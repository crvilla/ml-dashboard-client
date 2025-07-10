import LeadRow from './LeadRow'

type Lead = Parameters<typeof LeadRow>[0]['lead']

export default function LeadsTable({
  leads,
  onSortToggle,
  sortOrder,
}: {
  leads: Lead[]
  onSortToggle: () => void
  sortOrder: 'asc' | 'desc'
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-[1100px] text-sm text-gray-700 bg-white">
        <thead className="bg-white shadow-sm sticky top-0 z-10">
          <tr>
            <th className="w-8 px-2 py-3 text-left"></th>
            <th className="px-4 py-3 text-left">Nombre</th>
            <th className="px-4 py-3 text-left">Teléfono</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Producto</th>
            <th className="px-4 py-3 text-left">Precio</th>
            <th className="px-4 py-3 text-left">Tipo</th>
            <th className="px-4 py-3 text-left">Parte de pago</th>
            <th className="px-4 py-3 text-left">Financia</th>
            <th className="px-4 py-3 text-left">Estado</th>
            <th
              className="px-4 py-3 text-left cursor-pointer select-none"
              onClick={onSortToggle}
            >
              Fecha {sortOrder === 'asc' ? '↑' : '↓'}
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <LeadRow key={lead.id} lead={lead} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
