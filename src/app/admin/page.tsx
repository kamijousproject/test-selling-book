import { BookOpen, Users, ShoppingCart, DollarSign, TrendingUp, Package } from 'lucide-react'

const stats = [
  { name: 'หนังสือทั้งหมด', value: '1,234', icon: BookOpen, color: 'bg-pink-500', change: '+12%' },
  { name: 'ผู้ใช้งาน', value: '5,678', icon: Users, color: 'bg-purple-500', change: '+8%' },
  { name: 'คำสั่งซื้อ', value: '892', icon: ShoppingCart, color: 'bg-indigo-500', change: '+23%' },
  { name: 'รายได้', value: '฿456,789', icon: DollarSign, color: 'bg-green-500', change: '+15%' },
]

const recentOrders = [
  { id: 'ORD001', customer: 'สมชาย ใจดี', total: 850, status: 'pending', date: '2024-01-15' },
  { id: 'ORD002', customer: 'สมหญิง รักดี', total: 1200, status: 'processing', date: '2024-01-15' },
  { id: 'ORD003', customer: 'วิชัย สุขใจ', total: 450, status: 'shipped', date: '2024-01-14' },
  { id: 'ORD004', customer: 'มานี มีสุข', total: 2100, status: 'delivered', date: '2024-01-14' },
  { id: 'ORD005', customer: 'ปิติ ยินดี', total: 680, status: 'pending', date: '2024-01-13' },
]

const topBooks = [
  { title: 'Atomic Habits', sales: 156, revenue: 62244 },
  { title: 'แฮร์รี่ พอตเตอร์', sales: 134, revenue: 46900 },
  { title: 'เจ้าชายน้อย', sales: 98, revenue: 19502 },
  { title: 'คิดเป็น รวยเป็น', sales: 87, revenue: 25665 },
]

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const statusText: Record<string, string> = {
  pending: 'รอดำเนินการ',
  processing: 'กำลังจัดเตรียม',
  shipped: 'จัดส่งแล้ว',
  delivered: 'ส่งถึงแล้ว',
  cancelled: 'ยกเลิก',
}

export default function AdminDashboard() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📊 แดชบอร์ด</h1>
        <p className="text-gray-600 mt-1">ภาพรวมของร้านหนังสือ</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="flex items-center text-green-500 text-sm font-medium">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
              <p className="text-gray-500 text-sm mt-1">{stat.name}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">📦 คำสั่งซื้อล่าสุด</h2>
            <a href="/admin/orders" className="text-purple-600 text-sm font-medium hover:underline">
              ดูทั้งหมด
            </a>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Package className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{order.id}</p>
                    <p className="text-sm text-gray-500">{order.customer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-800">฿{order.total.toLocaleString()}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                    {statusText[order.status]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Selling Books */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">🏆 หนังสือขายดี</h2>
            <a href="/admin/books" className="text-purple-600 text-sm font-medium hover:underline">
              ดูทั้งหมด
            </a>
          </div>
          <div className="space-y-4">
            {topBooks.map((book, index) => (
              <div key={book.title} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-amber-600' : 'bg-purple-400'
                  }`}>
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-800">{book.title}</p>
                    <p className="text-sm text-gray-500">{book.sales} เล่ม</p>
                  </div>
                </div>
                <p className="font-medium text-green-600">฿{book.revenue.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
