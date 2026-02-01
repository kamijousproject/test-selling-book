'use client'

import { useState } from 'react'
import { Search, Eye, Package } from 'lucide-react'

const ordersData = [
  { id: 'ORD001', customer: 'สมชาย ใจดี', email: 'somchai@email.com', total: 850, status: 'pending', date: '2024-01-15', items: 3 },
  { id: 'ORD002', customer: 'สมหญิง รักดี', email: 'somying@email.com', total: 1200, status: 'processing', date: '2024-01-15', items: 2 },
  { id: 'ORD003', customer: 'วิชัย สุขใจ', email: 'wichai@email.com', total: 450, status: 'shipped', date: '2024-01-14', items: 1 },
  { id: 'ORD004', customer: 'มานี มีสุข', email: 'manee@email.com', total: 2100, status: 'delivered', date: '2024-01-14', items: 5 },
  { id: 'ORD005', customer: 'ปิติ ยินดี', email: 'piti@email.com', total: 680, status: 'pending', date: '2024-01-13', items: 2 },
  { id: 'ORD006', customer: 'นารี สวยงาม', email: 'naree@email.com', total: 920, status: 'cancelled', date: '2024-01-13', items: 3 },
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

export default function AdminOrdersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filteredOrders = ordersData.filter(order => {
    const matchSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = !statusFilter || order.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📦 จัดการคำสั่งซื้อ</h1>
        <p className="text-gray-600 mt-1">ดูและจัดการคำสั่งซื้อทั้งหมด</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-yellow-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-600">12</p>
          <p className="text-sm text-yellow-700">รอดำเนินการ</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">8</p>
          <p className="text-sm text-blue-700">กำลังจัดเตรียม</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">15</p>
          <p className="text-sm text-purple-700">จัดส่งแล้ว</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-600">156</p>
          <p className="text-sm text-green-700">ส่งถึงแล้ว</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="ค้นหาคำสั่งซื้อ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
          >
            <option value="">สถานะทั้งหมด</option>
            <option value="pending">รอดำเนินการ</option>
            <option value="processing">กำลังจัดเตรียม</option>
            <option value="shipped">จัดส่งแล้ว</option>
            <option value="delivered">ส่งถึงแล้ว</option>
            <option value="cancelled">ยกเลิก</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">หมายเลข</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">ลูกค้า</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">วันที่</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">รายการ</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">ยอดรวม</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">สถานะ</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-100 p-2 rounded-lg">
                        <Package className="h-5 w-5 text-purple-600" />
                      </div>
                      <span className="font-medium text-gray-800">{order.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-800">{order.customer}</p>
                      <p className="text-sm text-gray-500">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{order.date}</td>
                  <td className="px-6 py-4 text-gray-600">{order.items} รายการ</td>
                  <td className="px-6 py-4 font-medium text-gray-800">฿{order.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <select
                      defaultValue={order.status}
                      className={`px-3 py-1 rounded-full text-sm font-medium border-0 ${statusColors[order.status]}`}
                    >
                      <option value="pending">รอดำเนินการ</option>
                      <option value="processing">กำลังจัดเตรียม</option>
                      <option value="shipped">จัดส่งแล้ว</option>
                      <option value="delivered">ส่งถึงแล้ว</option>
                      <option value="cancelled">ยกเลิก</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end">
                      <button className="p-2 text-gray-400 hover:text-purple-500 transition-colors">
                        <Eye className="h-5 w-5" />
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
          <p className="text-sm text-gray-500">แสดง 1-{filteredOrders.length} จาก {filteredOrders.length} รายการ</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">ก่อนหน้า</button>
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg">1</button>
            <button className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">ถัดไป</button>
          </div>
        </div>
      </div>
    </div>
  )
}
