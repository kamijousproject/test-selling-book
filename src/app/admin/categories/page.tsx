'use client'

import { useState } from 'react'
import { Plus, Edit, Trash2, FolderOpen } from 'lucide-react'

const categoriesData = [
  { id: '1', name: 'นิยาย', bookCount: 156 },
  { id: '2', name: 'พัฒนาตนเอง', bookCount: 89 },
  { id: '3', name: 'การ์ตูน', bookCount: 234 },
  { id: '4', name: 'คอมพิวเตอร์', bookCount: 67 },
  { id: '5', name: 'การเงิน', bookCount: 45 },
  { id: '6', name: 'ประวัติศาสตร์', bookCount: 38 },
  { id: '7', name: 'วิทยาศาสตร์', bookCount: 52 },
  { id: '8', name: 'ศิลปะ', bookCount: 29 },
]

export default function AdminCategoriesPage() {
  const [showModal, setShowModal] = useState(false)
  const [editCategory, setEditCategory] = useState<typeof categoriesData[0] | null>(null)
  const [categoryName, setCategoryName] = useState('')

  const handleOpenModal = (category?: typeof categoriesData[0]) => {
    if (category) {
      setEditCategory(category)
      setCategoryName(category.name)
    } else {
      setEditCategory(null)
      setCategoryName('')
    }
    setShowModal(true)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📂 จัดการหมวดหมู่</h1>
          <p className="text-gray-600 mt-1">เพิ่ม แก้ไข ลบหมวดหมู่หนังสือ</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg"
        >
          <Plus className="h-5 w-5" />
          เพิ่มหมวดหมู่ใหม่
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categoriesData.map((category) => (
          <div key={category.id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <FolderOpen className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleOpenModal(category)}
                  className="p-2 text-gray-400 hover:text-purple-500 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{category.name}</h3>
            <p className="text-gray-500 text-sm">{category.bookCount} หนังสือ</p>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-800">
                {editCategory ? '✏️ แก้ไขหมวดหมู่' : '➕ เพิ่มหมวดหมู่ใหม่'}
              </h2>
            </div>
            <form className="p-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อหมวดหมู่</label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="กรอกชื่อหมวดหมู่"
                />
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
                {editCategory ? 'บันทึก' : 'เพิ่ม'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
