
'use client'

import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  const handleLogin = () => {
    router.push('/login')
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="text-center space-y-6">
        <h1 className="text-3xl font-bold text-orange-600">Bienvenido a la Plataforma</h1>
        <p className="text-gray-700">Por favor inicia sesión para continuar</p>
        <button
          onClick={handleLogin}
          className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
        >
          Iniciar sesión
        </button>
      </div>
    </main>
  )
}
