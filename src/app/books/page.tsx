import BookCard from "@/components/BookCard";
import { Search } from "lucide-react";

const allBooks = [
  { id: "1", title: "แฮร์รี่ พอตเตอร์ กับศิลาอาถรรพ์", author: "J.K. Rowling", price: 350, image: null, category: "นิยาย" },
  { id: "2", title: "เจ้าชายน้อย", author: "Antoine de Saint-Exupéry", price: 199, image: null, category: "นิยาย" },
  { id: "3", title: "คิดเป็น รวยเป็น", author: "Napoleon Hill", price: 295, image: null, category: "พัฒนาตนเอง" },
  { id: "4", title: "Atomic Habits", author: "James Clear", price: 399, image: null, category: "พัฒนาตนเอง" },
  { id: "5", title: "สอนลูกให้รวย", author: "Robert Kiyosaki", price: 320, image: null, category: "การเงิน" },
  { id: "6", title: "ศิลปะแห่งการไม่แคร์", author: "Mark Manson", price: 285, image: null, category: "พัฒนาตนเอง" },
  { id: "7", title: "โดราเอมอน เล่ม 1", author: "Fujiko F. Fujio", price: 75, image: null, category: "การ์ตูน" },
  { id: "8", title: "One Piece เล่ม 1", author: "Eiichiro Oda", price: 85, image: null, category: "การ์ตูน" },
  { id: "9", title: "Python สำหรับผู้เริ่มต้น", author: "ดร.สมชาย", price: 450, image: null, category: "คอมพิวเตอร์" },
  { id: "10", title: "JavaScript Modern", author: "John Doe", price: 520, image: null, category: "คอมพิวเตอร์" },
  { id: "11", title: "ประวัติศาสตร์โลก", author: "ศ.ดร.ประวัติ", price: 380, image: null, category: "ประวัติศาสตร์" },
  { id: "12", title: "ทฤษฎีสัมพัทธภาพ", author: "Albert Einstein", price: 299, image: null, category: "วิทยาศาสตร์" },
];

export default function BooksPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            📖 หนังสือทั้งหมด
          </h1>
          <p className="text-gray-600">เลือกหนังสือที่คุณชื่นชอบได้เลย</p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="ค้นหาหนังสือ..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
            </div>
            <select className="px-6 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
              <option value="">หมวดหมู่ทั้งหมด</option>
              <option value="novel">นิยาย</option>
              <option value="self-help">พัฒนาตนเอง</option>
              <option value="comic">การ์ตูน</option>
              <option value="computer">คอมพิวเตอร์</option>
              <option value="finance">การเงิน</option>
            </select>
            <select className="px-6 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white">
              <option value="">เรียงตาม</option>
              <option value="newest">ใหม่ล่าสุด</option>
              <option value="price-low">ราคาต่ำ-สูง</option>
              <option value="price-high">ราคาสูง-ต่ำ</option>
              <option value="popular">ยอดนิยม</option>
            </select>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center space-x-2">
            <button className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:bg-purple-50 transition-colors">
              ก่อนหน้า
            </button>
            <button className="px-4 py-2 rounded-full bg-purple-500 text-white">1</button>
            <button className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:bg-purple-50 transition-colors">2</button>
            <button className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:bg-purple-50 transition-colors">3</button>
            <button className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:bg-purple-50 transition-colors">
              ถัดไป
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
