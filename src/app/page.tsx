'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-950 p-8 sm:p-20 gap-10 text-center">


      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-gray-100">
        Bienvenido al Panel de Administración de Leads 🚗
      </h1>

      <p className="text-gray-600 dark:text-gray-300 max-w-xl">
        Aquí puedes ver todos los leads registrados, filtrarlos por tipo, nombre, documento o producto. Administra fácilmente la información de tus clientes potenciales.
      </p>

      <Link
        href="/leads"
        className="bg-orange-500 hover:bg-orange-600 text-white text-lg font-semibold py-3 px-8 rounded-full shadow-md transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        Ver Leads
      </Link>

    </div>
  )
}
