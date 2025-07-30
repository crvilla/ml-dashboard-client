'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

export function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    const tokenMatch = document.cookie.match(/authToken=([^;]+)/)
    const token = tokenMatch?.[1]

    await fetch('/api/users/logout', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    document.cookie = 'authToken=; Max-Age=0; path=/'
    router.push('/login')
  }

  return (
    <button
      onClick={handleLogout}
      className="w-full flex items-center gap-2 px-3 py-2 rounded-2xl border border-orange-300 bg-orange-50 text-orange-700 hover:bg-orange-100 transition-all text-sm font-medium"
    >
      <LogOut className="w-5 h-5 text-orange-500" />
      Cerrar sesión
    </button>
  )
}
