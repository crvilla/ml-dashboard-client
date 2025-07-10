export const SALES_CHAT_STATUS_MAP: Record<string, string> = {
  ACTIVE: 'Activo',
  INTERESTED: 'Interesado',
  CLEAR_INTEREST: 'Interés claro',
  QUALIFYING: 'Calificando',
  QUALIFIED: 'Calificado',
  CLOSED: 'Cerrado',
  WAITING_DOCS: 'Esperando documentos',
  ESCALATED: 'Escalado',
  LOST: 'Perdido',
  PAUSED_BY_INACTIVITY: 'Pausado por inactividad',
  SHEDULER: 'Agendado',
}

export const SALES_CHAT_STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'bg-blue-100 text-blue-700',
  INTERESTED: 'bg-indigo-100 text-indigo-700',
  CLEAR_INTEREST: 'bg-purple-100 text-purple-700',
  QUALIFYING: 'bg-yellow-100 text-yellow-800',
  QUALIFIED: 'bg-green-100 text-green-700',
  CLOSED: 'bg-gray-200 text-gray-800',
  WAITING_DOCS: 'bg-orange-100 text-orange-700',
  ESCALATED: 'bg-red-100 text-red-700',
  LOST: 'bg-gray-100 text-gray-500 italic',
  PAUSED_BY_INACTIVITY: 'bg-zinc-100 text-zinc-600',
  SHEDULER: 'bg-teal-100 text-teal-700',
}
