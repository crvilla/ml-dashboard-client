'use client'

import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface StatusData {
  name: string
  value: number
}

const COLORS: Record<string, string> = {
  'Activos': '#fcd34d',         // Amarillo pastel
  'Interés': '#fdba74',         // Naranja suave
  'Interés claro': '#fca5a5',   // Salmón claro
  'Calificación': '#fbbf24',    // Amarillo más fuerte
  'Pend. info/doc': '#f97316',  // Naranja intenso
  'Pausa': '#fed7aa',           // Beige/naranja claro
  'Lead exitoso': '#fb923c',    // Naranja medio
  'Cerrados sin éxito': '#f87171', // Rojo pastel
  'No gestionados': '#fda4af',  // Rosa pálido
}

export default function SalesChatStatusChart() {
  const [data, setData] = useState<StatusData[]>([])

  const fetchData = async () => {
    const tokenMatch = document.cookie.match(/authToken=([^;]+)/)
    const authToken = tokenMatch?.[1]
    if (!authToken) return

    try {
      const res = await fetch('/api/dashboard/sales_status', {
        headers: { Authorization: `Bearer ${authToken}` },
      })

      if (res.ok) {
        const json = await res.json()
        setData(json)
      } else {
        console.error('Error al obtener datos:', res.statusText)
      }
    } catch (error) {
      console.error('Error cargando estado de chats:', error)
    }
  }

  useEffect(() => {
    fetchData() // primera carga
    const intervalId = setInterval(fetchData, 120000) // cada 2 minutos

    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className="w-full bg-white rounded-xl shadow p-4 mt-8">
      <h2 className="text-lg text-center font-bold text-orange-800 mb-4">
        Estado de conversaciones
      </h2>
      <div style={{ width: '100%', height: 350 }}>
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: 60, bottom: 10 }}>
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={120} />
            <Tooltip />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#ccc'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
