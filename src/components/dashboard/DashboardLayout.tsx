'use client'

import { useEffect, useState } from 'react'
import { RocketIcon } from 'lucide-react'
import DashboardCard from './DashboardCard'
import SalesChatStatusChart from './SalesChatStatusChart'

interface DashboardData {
  requiresFinancingCount: number
  willingToQualifyCount: number
  hasTradeInVehicleCount: number
  calledClientCount: number
  allFalseCount: number
}

export default function DashboardLayout() {
  const [data, setData] = useState<DashboardData | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      const tokenMatch = document.cookie.match(/authToken=([^;]+)/)
      const authToken = tokenMatch?.[1]
      if (!authToken) return

      try {
        const res = await fetch('/api/dashboard/summary', {
          headers: { Authorization: `Bearer ${authToken}` },
        })

        if (!res.ok) {
          console.error('No se pudo obtener la data del dashboard')
          return
        }

        const json = await res.json()
        setData(json)
      } catch (error) {
        console.error('Error cargando la data del dashboard:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="p-6 max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600">
          <RocketIcon className="w-8 h-8" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-orange-800">
          ¡Bienvenido al panel de control!
        </h1>
        <p className="text-gray-600 text-sm md:text-base">
          Estamos trabajando en nuevas funciones para ti. Pronto podrás acceder a reportes, gráficas, automatizaciones y mucho más.
        </p>
      </div>

      <div className="mt-10 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <DashboardCard title="Financiamiento solicitado" value={data?.requiresFinancingCount ?? '...'} />
          <DashboardCard title="Interés en precalificación" value={data?.willingToQualifyCount ?? '...'} />
          <DashboardCard title="Con vehículo en parte de pago" value={data?.hasTradeInVehicleCount ?? '...'} />
          <DashboardCard title="Contactos por llamar" value={data?.calledClientCount ?? '...'} />
          <DashboardCard title="Sin acciones registradas" value={data?.allFalseCount ?? '...'} />
        </div>

        <SalesChatStatusChart />
      </div>
    </div>
  )
}
