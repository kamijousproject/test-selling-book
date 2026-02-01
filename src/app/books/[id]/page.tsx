'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Heart, ArrowLeft, Star, Truck, Shield } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

const booksData: Record<string, {
  id: string
  title: string
  author: string
  price: number
  image: string | null
  description: string
  category: string
  stock: number
}> = {
  "1": { id: "1", title: "แฮร์รี่ พอตเตอร์ กับศิลาอาถรรพ์", author: "J.K. Rowling", price: 350, image: null, description: "เรื่องราวของเด็กชายกำพร้าที่ค้นพบว่าตนเองเป็นพ่อมด และได้เข้าเรียนที่โรงเรียนเวทมนตร์ฮอกวอตส์ ที่นั่นเขาได้พบกับเพื่อนใหม่ ศัตรู และความลับมากมาย", category: "นิยาย", stock: 25 },
  "2": { id: "2", title: "เจ้าชายน้อย", author: "Antoine de Saint-Exupéry", price: 199, image: null, description: "นิทานปรัชญาที่เล่าเรื่องราวของเจ้าชายน้อยจากดาวเคราะห์ดวงเล็กๆ ที่เดินทางมายังโลก และได้พบกับนักบินที่ตกอยู่ในทะเลทราย", category: "นิยาย", stock: 30 },
  "3": { id: "3", title: "คิดเป็น รวยเป็น", author: "Napoleon Hill", price: 295, image: null, description: "หนังสือพัฒนาตนเองที่สอนวิธีคิดเพื่อความสำเร็จ จากการศึกษาชีวิตของมหาเศรษฐีกว่า 500 คน", category: "พัฒนาตนเอง", stock: 15 },
  "4": { id: "4", title: "Atomic Habits", author: "James Clear", price: 399, image: null, description: "วิธีสร้างนิสัยดีและทำลายนิสัยเสียด้วยการเปลี่ยนแปลงเล็กๆ ที่ส่งผลยิ่งใหญ่", category: "พัฒนาตนเอง", stock: 20 },
  "5": { id: "5", title: "สอนลูกให้รวย", author: "Robert Kiyosaki", price: 320, image: null, description: "หนังสือการเงินที่สอนแนวคิดเรื่องเงินและการลงทุนที่โรงเรียนไม่ได้สอน", category: "การเงิน", stock: 18 },
  "6": { id: "6", title: "ศิลปะแห่งการไม่แคร์", author: "Mark Manson", price: 285, image: null, description: "หนังสือที่สอนให้เราเลือกแคร์ในสิ่งที่สำคัญจริงๆ และปล่อยวางสิ่งที่ไม่จำเป็น", category: "พัฒนาตนเอง", stock: 22 },
}

export default function BookDetailPage() {
  const params = useParams()
  const id = params.id as string
  const book = booksData[id]
  const addItem = useCartStore((state) => state.addItem)

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">ไม่พบหนังสือ</h1>
          <Link href="/books" className="text-purple-600 hover:underline">
            กลับไปหน้ารายการหนังสือ
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: `cart-${book.id}`,
      bookId: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
    })
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link
          href="/books"
          className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          กลับไปหน้ารายการหนังสือ
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Book Image */}
            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center">
                {book.image ? (
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover rounded-2xl"
                  />
                ) : (
                  <span className="text-9xl">📚</span>
                )}
              </div>
              <button className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:bg-pink-50 transition-colors">
                <Heart className="h-6 w-6 text-pink-500" />
              </button>
            </div>

            {/* Book Details */}
            <div className="flex flex-col">
              <span className="inline-block bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-medium w-fit mb-4">
                {book.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{book.title}</h1>
              <p className="text-gray-500 text-lg mb-4">โดย {book.author}</p>

              {/* Rating */}
              <div className="flex items-center mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
                <span className="ml-2 text-gray-600">(4.0) · 128 รีวิว</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-purple-600">
                  ฿{book.price.toLocaleString()}
                </span>
              </div>

              {/* Stock */}
              <div className="mb-6">
                <span className={`inline-flex items-center ${book.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  <span className={`w-2 h-2 rounded-full mr-2 ${book.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  {book.stock > 0 ? `มีสินค้า (${book.stock} เล่ม)` : 'สินค้าหมด'}
                </span>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-2">รายละเอียด</h3>
                <p className="text-gray-600 leading-relaxed">{book.description}</p>
              </div>

              {/* Add to Cart */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg"
                >
                  <ShoppingCart className="h-5 w-5" />
                  เพิ่มลงตะกร้า
                </button>
                <button className="px-6 py-4 border-2 border-purple-200 text-purple-600 rounded-full font-semibold hover:bg-purple-50 transition-colors">
                  ซื้อเลย
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-pink-50 rounded-xl">
                  <Truck className="h-6 w-6 text-pink-500" />
                  <div>
                    <p className="font-medium text-gray-800">จัดส่งฟรี</p>
                    <p className="text-sm text-gray-500">เมื่อซื้อครบ ฿500</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                  <Shield className="h-6 w-6 text-purple-500" />
                  <div>
                    <p className="font-medium text-gray-800">รับประกัน</p>
                    <p className="text-sm text-gray-500">คืนได้ใน 7 วัน</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
