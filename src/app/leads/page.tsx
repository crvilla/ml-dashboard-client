'use client'

import { useEffect, useState } from 'react'

type TradeInVehicle = {
  name: string | null
  brand: string | null
  model: string | null
  chassis: string | null
}

type Lead = {
  id: number
  name: string | null
  email: string | null
  phone: string
  documentNumber: string | null
  leadType: string | null
  productInterestSummary: string | null
  createdAt: string
  tradeInVehicle: TradeInVehicle | null
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [filters, setFilters] = useState({
    leadType: '',
    name: '',
    documentNumber: '',
    productInterestSummary: '',
  })

  useEffect(() => {
    const fetchLeads = async () => {
      const params = new URLSearchParams(filters).toString()
      const res = await fetch(`/api/business/leads?${params}`, {
        headers: {
          'x-business-token': '013e914527285867069c813676c5560204f38685773a1322',
        },
      })

      if (!res.ok) {
        console.error('Error fetching leads')
        return
      }

      const data = await res.json()
      setLeads(data)
    }

    fetchLeads()
  }, [filters])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>

      <div className="grid grid-cols-4 gap-4 mb-4">
        {Object.entries(filters).map(([key, value]) => (
          <input
            key={key}
            placeholder={key}
            className="border p-2 rounded"
            value={value}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, [key]: e.target.value }))
            }
          />
        ))}
      </div>

      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nombre</th>
            <th className="border p-2">Teléfono</th>
            <th className="border p-2">Documento</th>
            <th className="border p-2">Tipo</th>
            <th className="border p-2">Producto</th>
            <th className="border p-2">Vehículo</th>
            <th className="border p-2">Fecha</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td className="border p-2">{lead.name || '-'}</td>
              <td className="border p-2">{lead.phone}</td>
              <td className="border p-2">{lead.documentNumber || '-'}</td>
              <td className="border p-2">{lead.leadType || '-'}</td>
              <td className="border p-2">
                {lead.productInterestSummary?.slice(0, 50) || '-'}
              </td>
              <td className="border p-2">
                {lead.tradeInVehicle
                  ? `${lead.tradeInVehicle.name ?? ''} / ${lead.tradeInVehicle.brand ?? ''} / ${lead.tradeInVehicle.model ?? ''} / ${lead.tradeInVehicle.chassis ?? ''}`
                  : '-'}
              </td>
              <td className="border p-2">
                {new Date(lead.createdAt).toLocaleString('es-CO')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
