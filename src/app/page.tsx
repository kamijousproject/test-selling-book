import Link from "next/link";
import { Sparkles, BookOpen, Truck, Shield, Heart, Star } from "lucide-react";
import BookCard from "@/components/BookCard";

const featuredBooks = [
  {
    id: "1",
    title: "แฮร์รี่ พอตเตอร์ กับศิลาอาถรรพ์",
    author: "J.K. Rowling",
    price: 350,
    image: null,
  },
  {
    id: "2",
    title: "เจ้าชายน้อย",
    author: "Antoine de Saint-Exupéry",
    price: 199,
    image: null,
  },
  {
    id: "3",
    title: "คิดเป็น รวยเป็น",
    author: "Napoleon Hill",
    price: 295,
    image: null,
  },
  {
    id: "4",
    title: "Atomic Habits",
    author: "James Clear",
    price: 399,
    image: null,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Floating decorations */}
      <div className="fixed top-32 left-10 text-4xl animate-float opacity-20 pointer-events-none hidden lg:block">🐱</div>
      <div className="fixed top-48 right-16 text-3xl animate-float opacity-20 pointer-events-none hidden lg:block" style={{animationDelay: '1s'}}>📚</div>
      <div className="fixed bottom-32 left-20 text-3xl animate-float opacity-20 pointer-events-none hidden lg:block" style={{animationDelay: '2s'}}>🐾</div>
      <div className="fixed bottom-48 right-10 text-4xl animate-float opacity-20 pointer-events-none hidden lg:block" style={{animationDelay: '0.5s'}}>✨</div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 px-4">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
          <div className="absolute top-40 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center">
            {/* Cat mascot */}
            <div className="mb-8">
              <div className="inline-block relative">
                <span className="text-8xl lg:text-9xl animate-wiggle inline-block">🐱</span>
                <span className="absolute -top-2 -right-2 text-3xl animate-sparkle">✨</span>
                <span className="absolute -bottom-1 -left-2 text-2xl animate-float">💕</span>
              </div>
            </div>

            <div className="inline-flex items-center glass px-6 py-3 rounded-full mb-6 shadow-lg">
              <span className="text-xl mr-2">🐾</span>
              <span className="text-pink-600 font-medium">ยินดีต้อนรับสู่ร้านหนังสือน้องแมว!</span>
              <span className="text-xl ml-2">🐾</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">Neko Books</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              ค้นพบหนังสือดีๆ มากมาย ที่จะพาคุณไปสู่โลกแห่งจินตนาการ 📖✨
              <br />
              <span className="text-pink-500">พร้อมน้องแมวน่ารักคอยเป็นเพื่อนอ่านหนังสือ</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/books"
                className="group inline-flex items-center justify-center bg-gradient-to-r from-pink-400 via-pink-500 to-rose-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-pink-200 transition-all hover:-translate-y-1"
              >
                <span className="mr-2 group-hover:animate-wiggle">😺</span>
                เลือกซื้อหนังสือ
                <Sparkles className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center glass text-pink-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-pink-50 transition-all border-2 border-pink-200 hover:-translate-y-1"
              >
                <span className="mr-2">📂</span>
                ดูหมวดหมู่ทั้งหมด
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="glass px-6 py-4 rounded-2xl">
                <div className="text-3xl font-bold gradient-text">10,000+</div>
                <div className="text-gray-500 text-sm">หนังสือ 📚</div>
              </div>
              <div className="glass px-6 py-4 rounded-2xl">
                <div className="text-3xl font-bold gradient-text">5,000+</div>
                <div className="text-gray-500 text-sm">ลูกค้า 💕</div>
              </div>
              <div className="glass px-6 py-4 rounded-2xl">
                <div className="text-3xl font-bold gradient-text">4.9</div>
                <div className="text-gray-500 text-sm flex items-center gap-1">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" /> รีวิว
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-4xl">🎀</span>
            <h2 className="text-3xl font-bold gradient-text mt-4">ทำไมต้องเลือกเรา?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass rounded-3xl p-8 text-center card-hover border border-pink-100">
              <div className="inline-block p-4 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl mb-4">
                <span className="text-4xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">จัดส่งฟรี</h3>
              <p className="text-gray-500">สั่งซื้อครบ 500 บาท จัดส่งฟรีทั่วประเทศ 📦</p>
            </div>
            <div className="glass rounded-3xl p-8 text-center card-hover border border-pink-100">
              <div className="inline-block p-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl mb-4">
                <span className="text-4xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">รับประกันคุณภาพ</h3>
              <p className="text-gray-500">หนังสือแท้ 100% คืนเงินได้ภายใน 7 วัน ✨</p>
            </div>
            <div className="glass rounded-3xl p-8 text-center card-hover border border-pink-100">
              <div className="inline-block p-4 bg-gradient-to-br from-rose-100 to-orange-100 rounded-2xl mb-4">
                <span className="text-4xl">💝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">บริการด้วยใจ</h3>
              <p className="text-gray-500">ทีมงานพร้อมดูแลคุณตลอด 24 ชม. 🐱</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-3xl animate-wiggle inline-block">🐱</span>
              <span className="text-3xl">📚</span>
              <span className="text-3xl animate-sparkle">✨</span>
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-2">
              หนังสือแนะนำโดยน้องแมว
            </h2>
            <p className="text-gray-500">หนังสือยอดนิยมที่คุณไม่ควรพลาด!</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 text-pink-500 font-semibold hover:text-pink-600 transition-colors text-lg group"
            >
              <span>ดูหนังสือทั้งหมด</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
              <span className="group-hover:animate-wiggle">🐱</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative glass rounded-3xl p-12 text-center overflow-hidden border border-pink-200">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-pink-100/50 via-rose-100/50 to-purple-100/50"></div>
            
            {/* Cat decorations */}
            <div className="absolute top-4 left-8 text-4xl animate-float opacity-50">🐱</div>
            <div className="absolute bottom-4 right-8 text-4xl animate-float opacity-50" style={{animationDelay: '1s'}}>😺</div>
            
            <div className="relative">
              <span className="text-6xl mb-4 inline-block animate-wiggle">🎉</span>
              <h2 className="text-3xl font-bold gradient-text mb-4">
                สมัครสมาชิกวันนี้ รับส่วนลด 10%
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                เป็นสมาชิกครอบครัว Neko Books เพื่อรับสิทธิพิเศษและโปรโมชั่นมากมาย 💕
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-400 via-pink-500 to-rose-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-pink-200 transition-all hover:-translate-y-1"
              >
                <Heart className="h-5 w-5" />
                <span>สมัครสมาชิกเลย</span>
                <span>🐾</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
