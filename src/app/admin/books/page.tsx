'use client'

import { useState } from 'react'
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react'
import Link from 'next/link'

const booksData = [
  { id: '1', title: 'แฮร์รี่ พอตเตอร์ กับศิลาอาถรรพ์', author: 'J.K. Rowling', price: 350, stock: 25, category: 'นิยาย' },
  { id: '2', title: 'เจ้าชายน้อย', author: 'Antoine de Saint-Exupéry', price: 199, stock: 30, category: 'นิยาย' },
  { id: '3', title: 'คิดเป็น รวยเป็น', author: 'Napoleon Hill', price: 295, stock: 15, category: 'พัฒนาตนเอง' },
  { id: '4', title: 'Atomic Habits', author: 'James Clear', price: 399, stock: 20, category: 'พัฒนาตนเอง' },
  { id: '5', title: 'สอนลูกให้รวย', author: 'Robert Kiyosaki', price: 320, stock: 18, category: 'การเงิน' },
  { id: '6', title: 'ศิลปะแห่งการไม่แคร์', author: 'Mark Manson', price: 285, stock: 22, category: 'พัฒนาตนเอง' },
]

export default function AdminBooksPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editBook, setEditBook] = useState<typeof booksData[0] | null>(null)

  const filteredBooks = booksData.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📚 จัดการหนังสือ</h1>
          <p className="text-gray-600 mt-1">เพิ่ม แก้ไข ลบหนังสือในร้าน</p>
        </div>
        <button
          onClick={() => { setEditBook(null); setShowModal(true) }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg"
        >
          <Plus className="h-5 w-5" />
          เพิ่มหนังสือใหม่
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="ค้นหาหนังสือ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <select className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
            <option value="">หมวดหมู่ทั้งหมด</option>
            <option value="novel">นิยาย</option>
            <option value="self-help">พัฒนาตนเอง</option>
            <option value="finance">การเงิน</option>
          </select>
        </div>
      </div>

      {/* Books Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">หนังสือ</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">หมวดหมู่</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">ราคา</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">สต็อก</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">📚</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{book.title}</p>
                        <p className="text-sm text-gray-500">{book.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {book.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    ฿{book.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      book.stock > 20 ? 'bg-green-100 text-green-700' :
                      book.stock > 10 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {book.stock} เล่ม
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/books/${book.id}`}
                        className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Eye className="h-5 w-5" />
                      </Link>
                      <button
                        onClick={() => { setEditBook(book); setShowModal(true) }}
                        className="p-2 text-gray-400 hover:text-purple-500 transition-colors"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t flex items-center justify-between">
          <p className="text-sm text-gray-500">แสดง 1-{filteredBooks.length} จาก {filteredBooks.length} รายการ</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">ก่อนหน้า</button>
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg">1</button>
            <button className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">ถัดไป</button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-800">
                {editBook ? '✏️ แก้ไขหนังสือ' : '➕ เพิ่มหนังสือใหม่'}
              </h2>
            </div>
            <form className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อหนังสือ</label>
                <input
                  type="text"
                  defaultValue={editBook?.title || ''}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="กรอกชื่อหนังสือ"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ผู้แต่ง</label>
                <input
                  type="text"
                  defaultValue={editBook?.author || ''}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="กรอกชื่อผู้แต่ง"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ราคา (บาท)</label>
                  <input
                    type="number"
                    defaultValue={editBook?.price || ''}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">จำนวนสต็อก</label>
                  <input
                    type="number"
                    defaultValue={editBook?.stock || ''}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="0"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">หมวดหมู่</label>
                <select
                  defaultValue={editBook?.category || ''}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                >
                  <option value="">เลือกหมวดหมู่</option>
                  <option value="นิยาย">นิยาย</option>
                  <option value="พัฒนาตนเอง">พัฒนาตนเอง</option>
                  <option value="การเงิน">การเงิน</option>
                  <option value="การ์ตูน">การ์ตูน</option>
                  <option value="คอมพิวเตอร์">คอมพิวเตอร์</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">รายละเอียด</label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="กรอกรายละเอียดหนังสือ"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">รูปภาพ</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                  <p className="text-gray-500">ลากไฟล์มาวางที่นี่ หรือ คลิกเพื่อเลือกไฟล์</p>
                </div>
              </div>
            </form>
            <div className="p-6 border-t flex gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-6 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium hover:from-pink-600 hover:to-purple-700 transition-all">
                {editBook ? 'บันทึกการแก้ไข' : 'เพิ่มหนังสือ'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
