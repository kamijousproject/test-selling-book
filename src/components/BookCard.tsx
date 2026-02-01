'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Heart, Sparkles } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'

interface BookCardProps {
  id: string
  title: string
  author: string
  price: number
  image: string | null
}

export default function BookCard({ id, title, author, price, image }: BookCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const [isLiked, setIsLiked] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addItem({
      id: `cart-${id}`,
      bookId: id,
      title,
      author,
      price,
      image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  return (
    <div className="group relative">
      {/* Decorative cat ears */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-12 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[14px] border-l-transparent border-r-transparent border-b-pink-300 -rotate-12"></div>
        <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[14px] border-l-transparent border-r-transparent border-b-pink-300 rotate-12"></div>
      </div>
      
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden card-hover border border-pink-100/50">
        <Link href={`/books/${id}`}>
          <div className="relative h-56 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full">
                <span className="text-6xl animate-float">📚</span>
                <span className="text-2xl mt-2">🐱</span>
              </div>
            )}
            
            {/* Sparkle decoration */}
            <div className="absolute top-3 left-3">
              <Sparkles className="h-5 w-5 text-yellow-400 animate-sparkle" />
            </div>
          </div>
        </Link>
        
        {/* Like button */}
        <button 
          onClick={() => setIsLiked(!isLiked)}
          className={`absolute top-3 right-3 p-2.5 rounded-full transition-all duration-300 ${
            isLiked 
              ? 'bg-pink-500 text-white scale-110' 
              : 'bg-white/90 text-pink-400 hover:bg-pink-100'
          }`}
        >
          <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
        </button>
        
        <div className="p-5">
          <Link href={`/books/${id}`}>
            <h3 className="font-semibold text-gray-700 text-lg mb-1 line-clamp-1 hover:text-pink-500 transition-colors">
              {title}
            </h3>
          </Link>
          <p className="text-pink-400 text-sm mb-3 flex items-center gap-1">
            <span>✍️</span> {author}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">ราคา</span>
              <span className="text-xl font-bold gradient-text">
                ฿{price.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={isAdded}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                isAdded 
                  ? 'bg-green-400 text-white' 
                  : 'bg-gradient-to-r from-pink-400 to-rose-500 text-white hover:shadow-lg hover:shadow-pink-200 hover:-translate-y-0.5'
              }`}
            >
              {isAdded ? (
                <>
                  <span>✓</span>
                  <span>เพิ่มแล้ว!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  <span>เพิ่ม</span>
                </>
              )}
            </button>
          </div>
        </div>
        
        {/* Bottom decoration */}
        <div className="h-1 bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300"></div>
      </div>
    </div>
  )
}
