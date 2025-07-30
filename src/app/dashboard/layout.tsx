import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Sidebar } from './components/Sidebar'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers()
  const cookie = headersList.get('cookie') || ''
  const tokenMatch = cookie.match(/authToken=([^;]+)/)
  const token = tokenMatch?.[1]

  if (!token) {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 bg-gray-50 p-6">{children}</div>
    </div>
  )
}
