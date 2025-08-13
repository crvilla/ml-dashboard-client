'use client'

import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface StatusData {
  name: string
  value: number
}

const COLORS: Record<string, string> = {
  'Activos': '#60a5fa',
  'Interés': '#34d399',
  'Interés claro': '#10b981',
  'Calificación': '#fbbf24',
  'Pend. info/doc': '#f59e0b',
  'Pausa': '#9ca3af',
  'Lead exitoso': '#22c55e',
  'Cerrados sin éxito': '#ef4444',
  'No gestionados': '#6b7280',
}

export default function SalesChatStatusChart() {
  const [data, setData] = useState<StatusData[]>([])

  useEffect(() => {
    // Datos mock para diseño
    const mockData: StatusData[] = [
      { name: 'Activos', value: 45 },
      { name: 'Interés', value: 30 },
      { name: 'Interés claro', value: 20 },
      { name: 'Calificación', value: 15 },
      { name: 'Pend. info/doc', value: 8 },
      { name: 'Pausa', value: 10 },
      { name: 'Lead exitoso', value: 5 },
      { name: 'Cerrados sin éxito', value: 12 },
      { name: 'No gestionados', value: 7 }, // Perdidos + Escalados
    ]
    setData(mockData)
  }, [])

  return (
    <div className="w-full bg-white rounded-xl shadow p-4 mt-8">
      <h2 className="text-lg font-bold text-gray-800 mb-4">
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
