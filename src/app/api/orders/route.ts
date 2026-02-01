import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

function getUserFromToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  const token = authHeader.split(' ')[1]
  return verifyToken(token)
}

export async function GET(request: NextRequest) {
  try {
    const user = getUserFromToken(request)
    if (!user) {
      return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบ' }, { status: 401 })
    }

    const where = user.role === 'ADMIN' ? {} : { userId: user.userId }

    const orders = await prisma.order.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { book: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ orders })
  } catch (error) {
    console.error('Get orders error:', error)
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = getUserFromToken(request)
    if (!user) {
      return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบ' }, { status: 401 })
    }

    const { address, phone } = await request.json()

    if (!address || !phone) {
      return NextResponse.json(
        { error: 'กรุณากรอกที่อยู่และเบอร์โทรศัพท์' },
        { status: 400 }
      )
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: user.userId },
      include: { book: true },
    })

    if (cartItems.length === 0) {
      return NextResponse.json(
        { error: 'ไม่มีสินค้าในตะกร้า' },
        { status: 400 }
      )
    }

    const total = cartItems.reduce(
      (sum: number, item: { book: { price: number }; quantity: number }) => sum + item.book.price * item.quantity,
      0
    )

    const order = await prisma.order.create({
      data: {
        userId: user.userId,
        total,
        address,
        phone,
        orderItems: {
          create: cartItems.map((item: { bookId: string; quantity: number; book: { price: number } }) => ({
            bookId: item.bookId,
            quantity: item.quantity,
            price: item.book.price,
          })),
        },
      },
      include: {
        orderItems: { include: { book: true } },
      },
    })

    await prisma.cartItem.deleteMany({
      where: { userId: user.userId },
    })

    return NextResponse.json({
      message: 'สั่งซื้อสำเร็จ',
      order,
    })
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    )
  }
}
