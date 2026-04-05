'use client'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  FileText,
  Settings,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Sales', icon: ShoppingCart, path: '/sales' },
  { name: 'Customers', icon: Users, path: '/customers' },
  { name: 'Reports', icon: FileText, path: '/reports' },
  { name: 'Settings', icon: Settings, path: '/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold">SalesHub</h1>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center justify-between px-6 py-3 hover:bg-slate-700 transition-colors ${isActive ? 'bg-blue-600 border-r-4 border-blue-400' : ''
                }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={20} />
                <span>{item.name}</span>
              </div>
              {isActive && <ChevronRight size={16} />}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}