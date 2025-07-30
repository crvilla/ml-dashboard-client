'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Home,
  Briefcase,
} from 'lucide-react'
import { LogoutButton } from './LogoutButton'
import clsx from 'clsx'


export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  const toggleSidebar = () => setCollapsed(!collapsed)

  const navItems = [
    { href: '/dashboard', icon: <Home className="w-5 h-5" />, label: 'Inicio' },
    { href: '/dashboard/perfil', icon: <User className="w-5 h-5" />, label: 'Perfil' },
    { href: '/dashboard/business', icon: <Briefcase className="w-5 h-5" />, label: 'Negocios' },
  ]

  return (
    <aside
      className={clsx(
        'bg-white text-gray-900 flex flex-col justify-between border-r border-gray-200 transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          {!collapsed && (
            <h2 className="text-xl font-bold text-orange-500">Tu Mailo Admin</h2>
          )}
          <button
            onClick={toggleSidebar}
            className="p-1 rounded hover:bg-orange-100 transition-all"
            title={collapsed ? 'Expandir' : 'Comprimir'}
          >
            {collapsed ? (
              <ChevronRight className="text-orange-500 w-5 h-5" />
            ) : (
              <ChevronLeft className="text-orange-500 w-5 h-5" />
            )}
          </button>
        </div>

        <nav className="space-y-3">
          {navItems.map(({ href, icon, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-2 px-3 py-2 rounded hover:bg-orange-50 text-sm transition-all',
                collapsed && 'justify-center'
              )}
            >
              <span className="text-orange-500">{icon}</span>
              {!collapsed && <span>{label}</span>}
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-4">{!collapsed ? <LogoutButton /> : <LogOut className="text-orange-500 w-5 h-5 mx-auto" />}</div>
    </aside>
  )
}
