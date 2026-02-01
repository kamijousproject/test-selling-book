import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const book = await prisma.book.findUnique({
      where: { id },
      include: { category: true },
    })

    if (!book) {
      return NextResponse.json(
        { error: 'ไม่พบหนังสือ' },
        { status: 404 }
      )
    }

    return NextResponse.json({ book })
  } catch (error) {
    console.error('Get book error:', error)
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { title, author, description, price, image, stock, categoryId } = await request.json()

    const book = await prisma.book.update({
      where: { id },
      data: {
        title,
        author,
        description,
        price: price ? parseFloat(price) : undefined,
        image,
        stock: stock !== undefined ? parseInt(stock) : undefined,
        categoryId,
      },
      include: { category: true },
    })

    return NextResponse.json({
      message: 'แก้ไขหนังสือสำเร็จ',
      book,
    })
  } catch (error) {
    console.error('Update book error:', error)
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.book.delete({
      where: { id },
    })

    return NextResponse.json({
      message: 'ลบหนังสือสำเร็จ',
    })
  } catch (error) {
    console.error('Delete book error:', error)
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    )
  }
}
