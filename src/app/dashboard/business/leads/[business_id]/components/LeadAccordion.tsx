'use client'

import { useRouter } from 'next/navigation'
import { Calendar, MessagesSquare } from 'lucide-react'
import { Lead } from '../../types'

export default function LeadAccordion({
  lead,
  onOpenAgenda,
  showAgendaButton = false,
}: {
  lead: Lead
  onOpenAgenda: () => void
  showAgendaButton?: boolean
}) {
  const router = useRouter()

  const handleViewMessages = () => {
    // Aquí asumimos que tienes lead.businessId y lead.salesChatId para construir la URL
    router.push(`/dashboard/business/leads/${lead.businessId}/saleschat/${lead.salesChatId}`)
  }

  return (
    <tr className="bg-white border-b">
      <td colSpan={11} className="px-6 py-6 text-sm text-gray-700">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="col-span-3 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3">
            <div><span className="font-semibold text-gray-800">Nombre completo:</span> {lead.fullName || 'No disponible'}</div>
            <div><span className="font-semibold text-gray-800">Documento:</span> {lead.documentNumber || 'No disponible'}</div>
            <div><span className="font-semibold text-gray-800">Email:</span> {lead.email || 'No disponible'}</div>
            <div><span className="font-semibold text-gray-800">Teléfono:</span> {lead.phone}</div>
            <div><span className="font-semibold text-gray-800">Tipo de Lead:</span> {lead.leadType || '-'}</div>
            <div><span className="font-semibold text-gray-800">Interés:</span> {lead.searchTerm || '-'}</div>
            <div><span className="font-semibold text-gray-800">Califica:</span> {lead.willingToQualify ? 'Sí' : 'No'}</div>
            <div><span className="font-semibold text-gray-800">Financiación:</span> {lead.requiresFinancing ? 'Sí' : 'No'}</div>
            <div><span className="font-semibold text-gray-800">Parte de pago:</span> {lead.hasTradeInVehicle ? 'Sí' : 'No'}</div>
            <div><span className="font-semibold text-gray-800">Requiere una LLamada:</span> {lead.calledClient ? 'Sí' : 'No'}</div>
          </div>

          <div className="flex flex-col justify-start items-start lg:items-end gap-3">
            {showAgendaButton && (
              <button
                onClick={onOpenAgenda}
                className="flex items-center gap-2 px-4 py-2 rounded-md bg-orange-100 text-orange-700 font-medium hover:bg-orange-200 transition"
              >
                <Calendar className="w-4 h-4" />
                Ver agenda
              </button>
            )}
            <button
              onClick={handleViewMessages}
              className="flex items-center gap-2 px-4 py-2 rounded-md bg-orange-100 text-orange-700 font-medium hover:bg-orange-200 transition"
            >
              <MessagesSquare className="w-4 h-4" />
              Ver mensajes
            </button>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-gray-800 mb-1">Resumen del interés:</p>
          <div className="text-gray-700 whitespace-pre-line">
            {lead.productInterestSummary || 'No disponible'}
          </div>
        </div>
      </td>
    </tr>
  )
}
