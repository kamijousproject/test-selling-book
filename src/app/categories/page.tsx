import Link from 'next/link'
import { BookOpen, Sparkles, Heart, Code, DollarSign, History, Beaker, Palette } from 'lucide-react'

const categories = [
  { id: '1', name: 'นิยาย', icon: BookOpen, count: 156, color: 'from-pink-400 to-rose-500' },
  { id: '2', name: 'พัฒนาตนเอง', icon: Sparkles, count: 89, color: 'from-purple-400 to-indigo-500' },
  { id: '3', name: 'การ์ตูน', icon: Heart, count: 234, color: 'from-red-400 to-pink-500' },
  { id: '4', name: 'คอมพิวเตอร์', icon: Code, count: 67, color: 'from-blue-400 to-cyan-500' },
  { id: '5', name: 'การเงิน', icon: DollarSign, count: 45, color: 'from-green-400 to-emerald-500' },
  { id: '6', name: 'ประวัติศาสตร์', icon: History, count: 38, color: 'from-amber-400 to-orange-500' },
  { id: '7', name: 'วิทยาศาสตร์', icon: Beaker, count: 52, color: 'from-teal-400 to-cyan-500' },
  { id: '8', name: 'ศิลปะ', icon: Palette, count: 29, color: 'from-fuchsia-400 to-purple-500' },
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            📂 หมวดหมู่หนังสือ
          </h1>
          <p className="text-gray-600">เลือกหมวดหมู่ที่คุณสนใจ</p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                href={`/books?category=${category.id}`}
                className="group"
              >
                <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1`}>
                  <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                  <p className="text-white/80">{category.count} เล่ม</p>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Popular in Categories */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            ✨ หนังสือยอดนิยมในแต่ละหมวด
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 6).map((category) => {
              const Icon = category.icon
              return (
                <div key={category.id} className="bg-white rounded-2xl shadow-md p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`bg-gradient-to-br ${category.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-800">{category.name}</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">หนังสือยอดนิยม #1</span>
                      <span className="text-purple-600 font-medium">฿299</span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">หนังสือยอดนิยม #2</span>
                      <span className="text-purple-600 font-medium">฿350</span>
                    </li>
                    <li className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">หนังสือยอดนิยม #3</span>
                      <span className="text-purple-600 font-medium">฿199</span>
                    </li>
                  </ul>
                  <Link
                    href={`/books?category=${category.id}`}
                    className="block text-center text-purple-600 font-medium mt-4 hover:text-purple-700"
                  >
                    ดูทั้งหมด →
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
