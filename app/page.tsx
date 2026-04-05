'use client'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import StatsCard from './components/StatsCard'
import { AreaChartComponent, BarChartComponent } from './components/Chart'
import DataTable from './components/DataTable'
import { DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react'

// Sample data - Replace with API calls
const statsData = [
  { title: 'Total Revenue', value: '$93,420', trend: 12.5, icon: DollarSign },
  { title: 'Monthly Sales', value: '1,430', trend: 8.2, icon: ShoppingCart },
  { title: 'Conversion Rate', value: '13.2%', trend: -2.1, icon: TrendingUp },
  { title: 'Active Deals', value: '43', trend: 5.7, icon: Users },
]

const areaChartData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
  { name: 'Jul', revenue: 7000 },
]

const barChartData = [
  { name: 'Week 1', sales: 400, target: 350 },
  { name: 'Week 2', sales: 300, target: 400 },
  { name: 'Week 3', sales: 550, target: 500 },
  { name: 'Week 4', sales: 450, target: 450 },
]

const tableData = [
  { id: 1, customer: 'Acme Corp', date: '2024-01-15', amount: 12500, status: 'Completed' },
  { id: 2, customer: 'TechStart Inc', date: '2024-01-14', amount: 8900, status: 'Pending' },
  { id: 3, customer: 'Global Solutions', date: '2024-01-13', amount: 15600, status: 'Completed' },
  { id: 4, customer: 'Innovate Ltd', date: '2024-01-12', amount: 6700, status: 'Pending' },
  { id: 5, customer: 'Future Systems', date: '2024-01-11', amount: 11200, status: 'Completed' },
]

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 ml-64">
        <Header />

        <main className="pt-24 pb-12 px-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back! Here's what's happening with your sales today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Revenue Overview</h2>
              <AreaChartComponent data={areaChartData} />
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Sales vs Target</h2>
              <BarChartComponent data={barChartData} />
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800">Recent Transactions</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </button>
              </div>
            </div>
            <DataTable data={tableData} />
          </div>
        </main>
      </div>
    </div>
  )
}