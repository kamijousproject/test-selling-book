'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()
  const totalPrice = getTotalPrice()

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="text-8xl mb-6">🛒</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">ตะกร้าของคุณว่างเปล่า</h1>
            <p className="text-gray-600 mb-8">ยังไม่มีสินค้าในตะกร้า ไปเลือกหนังสือกันเถอะ!</p>
            <Link
              href="/books"
              className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              เลือกซื้อหนังสือ
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">🛒 ตะกร้าสินค้า</h1>
            <p className="text-gray-600 mt-1">{items.length} รายการ</p>
          </div>
          <Link
            href="/books"
            className="inline-flex items-center text-purple-600 hover:text-purple-700"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            เลือกซื้อต่อ
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.bookId}
                className="bg-white rounded-2xl shadow-md p-6 flex gap-6"
              >
                {/* Book Image */}
                <div className="w-24 h-32 bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={96}
                      height={128}
                      className="object-cover rounded-xl"
                    />
                  ) : (
                    <span className="text-4xl">📚</span>
                  )}
                </div>

                {/* Book Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-3">{item.author}</p>
                  <p className="text-purple-600 font-bold text-xl">฿{item.price.toLocaleString()}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.bookId)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.bookId, item.quantity - 1)}
                      className="p-1 hover:bg-white rounded-full transition-colors"
                    >
                      <Minus className="h-4 w-4 text-gray-600" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.bookId, item.quantity + 1)}
                      className="p-1 hover:bg-white rounded-full transition-colors"
                    >
                      <Plus className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart */}
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-medium"
            >
              ล้างตะกร้าทั้งหมด
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6">สรุปคำสั่งซื้อ</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>ราคาสินค้า</span>
                  <span>฿{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>ค่าจัดส่ง</span>
                  <span>{totalPrice >= 500 ? 'ฟรี' : '฿50'}</span>
                </div>
                {totalPrice < 500 && (
                  <div className="bg-pink-50 text-pink-600 text-sm p-3 rounded-lg">
                    🎁 ซื้อเพิ่มอีก ฿{(500 - totalPrice).toLocaleString()} รับส่งฟรี!
                  </div>
                )}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>รวมทั้งหมด</span>
                    <span className="text-purple-600">
                      ฿{(totalPrice + (totalPrice >= 500 ? 0 : 50)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg"
              >
                ดำเนินการสั่งซื้อ
              </Link>

              <div className="mt-6 text-center text-sm text-gray-500">
                🔒 การชำระเงินปลอดภัย 100%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
