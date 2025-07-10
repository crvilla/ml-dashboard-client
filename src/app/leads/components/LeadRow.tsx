import { useState } from 'react'
import { Eye, CalendarClock, ChevronDown } from 'lucide-react'
import { SALES_CHAT_STATUS_MAP, SALES_CHAT_STATUS_COLORS } from '../constants'

type TradeInVehicle = {
  name: string | null
  brand: string | null
  model: string | null
  chassis: string | null
}

type Lead = {
  id: number
  name: string | null
  fullName: string | null
  email: string | null
  phone: string
  documentNumber: string | null
  searchTerm: string | null
  leadType: string | null
  requiresFinancing: boolean
  willingToQualify: boolean
  hasTradeInVehicle: boolean
  calledClient: boolean
  salesChatId: string
  productInterestSummary: string | null
  tradeInVehicle: TradeInVehicle | null
  createdAt: string
  salesChatStatus: string
}

export default function LeadRow({
  lead,
  onOpenTradeIn,
}: {
  lead: Lead
  onOpenTradeIn: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <tr
        className="border-b hover:bg-orange-50 transition cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <td className="px-2 py-3 text-center">
          <ChevronDown
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </td>
        <td className="px-4 py-3">
          {new Date(lead.createdAt).toLocaleDateString('es-CO', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          })}
        </td>
        <td className="px-4 py-3">{lead.name || '-'}</td>
        <td className="px-4 py-3">
          {lead.productInterestSummary?.match(/\$ ?([\d,]+)/)?.[0] ?? '-'}
        </td>
        <td className="px-4 py-3">{lead.leadType || '-'}</td>
        
        <td className="px-4 py-3 text-center">
          {lead.tradeInVehicle ? (
            <button
              className="text-orange-600 hover:text-orange-800"
              title="Ver parte de pago"
              onClick={(e) => {
                e.stopPropagation()
                onOpenTradeIn()
              }}
            >
              <Eye className="w-4 h-4" />
            </button>
          ) : (
            'No'
          )}
        </td>
        <td className="px-4 py-3">{lead.requiresFinancing ? 'Sí' : 'No'}</td> 
        <td className="px-4 py-3">
          <span
            className={`inline-flex items-center gap-2 px-2 py-1 rounded text-xs font-medium ${
              SALES_CHAT_STATUS_COLORS[lead.salesChatStatus] || 'bg-gray-100 text-gray-600'
            }`}
          >
            {SALES_CHAT_STATUS_MAP[lead.salesChatStatus] ?? 'Sin estado'}
            {lead.salesChatStatus === 'SHEDULER' && (
              <CalendarClock className="w-4 h-4 text-teal-800" />
            )}
          </span>
        </td>
        <td className="px-4 py-3">{lead.productInterestSummary?.slice(0, 40) || '-'}</td>
        <td className="px-4 py-3">{lead.phone}</td>
        <td className="px-4 py-3">{lead.email || '-'}</td>
      </tr>

      {isOpen && (
        <tr className="bg-gray-50 border-b">
          <td colSpan={11} className="px-6 py-4 text-sm text-gray-700">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div><strong>Nombre completo:</strong> {lead.fullName || 'No disponible'}</div>
              <div><strong>Documento:</strong> {lead.documentNumber || 'No disponible'}</div>
              <div><strong>Email:</strong> {lead.email || 'No disponible'}</div>
              <div><strong>Teléfono:</strong> {lead.phone}</div>
              <div><strong>Tipo de Lead:</strong> {lead.leadType || '-'}</div>
              <div><strong>Interes:</strong> {lead.searchTerm || '-'}</div>
              <div><strong>Califica:</strong> {lead.willingToQualify ? 'Sí' : 'No'}</div>
              <div><strong>Requiere financiación:</strong> {lead.requiresFinancing ? 'Sí' : 'No'}</div>
              <div><strong>Parte de pago:</strong> {lead.hasTradeInVehicle ? 'Sí' : 'No'}</div>
              <div><strong>Cliente Agendado:</strong> {lead.calledClient ? 'Sí' : 'No'}</div>
              <div className="col-span-2">
                <strong>Resumen del interés:</strong> {lead.productInterestSummary || 'No disponible'}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}
