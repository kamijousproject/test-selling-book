'use client'

import Link from 'next/link'
import { ShoppingCart, User, Menu, X, Heart, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const getTotalItems = useCartStore((state) => state.getTotalItems)
  const totalItems = getTotalItems()

  return (
    <nav className="glass sticky top-0 z-50 border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <span className="text-4xl animate-wiggle inline-block">🐱</span>
                <span className="absolute -top-1 -right-1 text-lg animate-sparkle">✨</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold gradient-text">Neko Books</span>
                <span className="text-xs text-pink-400 -mt-1">ร้านหนังสือน้องแมว 📚</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              href="/"
              className="px-4 py-2 rounded-full text-gray-600 hover:text-pink-500 hover:bg-pink-50 transition-all font-medium flex items-center gap-1"
            >
              <span>🏠</span> หน้าแรก
            </Link>
            <Link
              href="/books"
              className="px-4 py-2 rounded-full text-gray-600 hover:text-pink-500 hover:bg-pink-50 transition-all font-medium flex items-center gap-1"
            >
              <span>📖</span> หนังสือ
            </Link>
            <Link
              href="/categories"
              className="px-4 py-2 rounded-full text-gray-600 hover:text-pink-500 hover:bg-pink-50 transition-all font-medium flex items-center gap-1"
            >
              <span>📂</span> หมวดหมู่
            </Link>
            
            <div className="w-px h-8 bg-pink-200 mx-2"></div>
            
            <Link
              href="/cart"
              className="relative p-3 rounded-full text-gray-600 hover:text-pink-500 hover:bg-pink-50 transition-all group"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                  {totalItems}
                </span>
              )}
            </Link>
            
            <Link
              href="/login"
              className="flex items-center gap-2 bg-gradient-to-r from-pink-400 via-pink-500 to-rose-500 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-pink-200 transition-all font-medium group"
            >
              <span className="group-hover:animate-wiggle">😺</span>
              <span>เข้าสู่ระบบ</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-gray-600 hover:bg-pink-50"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-pink-100">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-600 hover:text-pink-500 hover:bg-pink-50 px-4 py-3 rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              <span>🏠</span> หน้าแรก
            </Link>
            <Link
              href="/books"
              className="flex items-center gap-2 text-gray-600 hover:text-pink-500 hover:bg-pink-50 px-4 py-3 rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              <span>📖</span> หนังสือทั้งหมด
            </Link>
            <Link
              href="/categories"
              className="flex items-center gap-2 text-gray-600 hover:text-pink-500 hover:bg-pink-50 px-4 py-3 rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              <span>📂</span> หมวดหมู่
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-2 text-gray-600 hover:text-pink-500 hover:bg-pink-50 px-4 py-3 rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              <span>🛒</span> ตะกร้า ({totalItems})
            </Link>
            <div className="pt-2">
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-400 to-rose-500 text-white px-4 py-3 rounded-xl font-medium"
                onClick={() => setIsOpen(false)}
              >
                <span>😺</span> เข้าสู่ระบบ
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
