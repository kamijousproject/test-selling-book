import { Heart, Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden">
      {/* Top wave decoration */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-12" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#fdf2f8"></path>
        </svg>
      </div>

      <div className="bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Cat decorations */}
          <div className="flex justify-center mb-8">
            <div className="flex items-end gap-4">
              <span className="text-4xl animate-wiggle inline-block">🐱</span>
              <span className="text-5xl">📚</span>
              <span className="text-4xl animate-wiggle inline-block" style={{animationDelay: '0.5s'}}>😺</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-white">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🐱</span>
                <span className="text-2xl font-bold">Neko Books</span>
              </div>
              <p className="text-pink-100 text-sm leading-relaxed">
                ร้านหนังสือออนไลน์ที่รวบรวมหนังสือดีๆ มากมาย
                พร้อมน้องแมวน่ารักคอยบริการ 💕
              </p>
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <span>📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <span>📸</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <span>🐦</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span>🔗</span> ลิงก์ด่วน
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/books" className="text-pink-100 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="group-hover:animate-wiggle">📖</span> หนังสือทั้งหมด
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="text-pink-100 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="group-hover:animate-wiggle">📂</span> หมวดหมู่
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="text-pink-100 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="group-hover:animate-wiggle">🛒</span> ตะกร้าสินค้า
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="text-pink-100 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="group-hover:animate-wiggle">⚙️</span> Admin
                  </Link>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span>📚</span> หมวดหมู่ยอดนิยม
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/books?category=novel" className="text-pink-100 hover:text-white transition-colors">
                    นิยาย
                  </Link>
                </li>
                <li>
                  <Link href="/books?category=comic" className="text-pink-100 hover:text-white transition-colors">
                    การ์ตูน
                  </Link>
                </li>
                <li>
                  <Link href="/books?category=self-help" className="text-pink-100 hover:text-white transition-colors">
                    พัฒนาตนเอง
                  </Link>
                </li>
                <li>
                  <Link href="/books?category=computer" className="text-pink-100 hover:text-white transition-colors">
                    คอมพิวเตอร์
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span>💌</span> ติดต่อเรา
              </h3>
              <ul className="space-y-3 text-pink-100">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>meow@nekobooks.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>02-CAT-BOOK</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>กรุงเทพฯ, ประเทศไทย</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-pink-300/30 mt-10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="flex items-center text-pink-100 text-sm">
                Made with <Heart className="h-4 w-4 mx-1 text-white fill-white animate-pulse" /> by Neko Books Team
                <span className="ml-2">🐱</span>
              </p>
              <p className="text-pink-200 text-sm">
                © 2024 Neko Books. All rights reserved. 🐾
              </p>
            </div>
            
            {/* Cat paw prints */}
            <div className="flex justify-center gap-4 mt-6 opacity-50">
              <span className="text-xl">🐾</span>
              <span className="text-xl">🐾</span>
              <span className="text-xl">🐾</span>
              <span className="text-xl">🐾</span>
              <span className="text-xl">🐾</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
