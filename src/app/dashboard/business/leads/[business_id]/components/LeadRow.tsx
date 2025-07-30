import { useState } from 'react'
import { Eye, CalendarClock, ChevronDown } from 'lucide-react'
import { Lead } from '../../types'
import LeadAccordion from './LeadAccordion'
import { SALES_CHAT_STATUS_COLORS, SALES_CHAT_STATUS_MAP } from '../constants'

export default function LeadRow({
  lead,
  onOpenTradeIn,
  onOpenAgenda,
}: {
  lead: Lead
  onOpenTradeIn: () => void
  onOpenAgenda: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)

  const handleViewMessages = () => {
    console.log('Ir a ver mensajes para:', lead.id)
  }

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
        <LeadAccordion
          lead={lead}
          onOpenAgenda={onOpenAgenda}
          onViewMessages={handleViewMessages}
        />
      )}
    </>
  )
}
