'use client'

type LeadInfo = {
  fullName: string
  documentNumber: string
  email: string
  phone: string
  leadType: string
  status: string
  salesChatStatus: string
}

export default function LeadInfoPanel({ lead }: { lead: LeadInfo }) {
  return (
    <aside className="w-[40%] bg-white rounded shadow p-6 flex flex-col gap-6">
      <h2 className="text-xl font-semibold mb-4">Información del Lead</h2>
      <div className="text-gray-700 space-y-2">
        <p><strong>Nombre:</strong> {lead.fullName}</p>
        <p><strong>Documento:</strong> {lead.documentNumber}</p>
        <p><strong>Email:</strong> {lead.email}</p>
        <p><strong>Teléfono:</strong> {lead.phone}</p>
        <p><strong>Tipo de Lead:</strong> {lead.leadType}</p>
        <p><strong>Estado del Lead:</strong> {lead.status}</p>
        <p><strong>Estado del Chat:</strong> {lead.salesChatStatus}</p>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <button className="bg-orange-500 hover:bg-orange-600 text-white rounded py-2 font-semibold transition">
          Enviar mensaje nuevo
        </button>
        <button className="bg-gray-200 hover:bg-gray-300 rounded py-2 font-semibold transition">
          Marcar como cerrado
        </button>
        <button className="bg-red-500 hover:bg-red-600 text-white rounded py-2 font-semibold transition">
          Eliminar chat
        </button>
      </div>
    </aside>
  )
}
