import LeadRow from './LeadRow'

type Lead = Parameters<typeof LeadRow>[0]['lead']

type Sort = {
  field: string
  order: 'asc' | 'desc'
}

export default function LeadsTable({
  leads,
  sort,
  onSortChange,
}: {
  leads: Lead[]
  sort: Sort
  onSortChange: (field: string) => void
}) {
  const isSorted = (field: string) => sort.field === field

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-[1100px] text-sm text-gray-700 bg-white">
        <thead className="bg-white shadow-sm sticky top-0 z-10">
          <tr>
            <th className="w-8 px-2 py-3 text-left"></th>

            {/* Columnas ordenables */}
            {[
              { label: 'Fecha', field: 'createdAt' },
              { label: 'Nombre', field: 'name' },
              { label: 'Precio', field: 'productInterestSummary' },
              { label: 'Tipo', field: 'leadType' },
              { label: 'Parte de pago', field: 'hasTradeInVehicle' },
              { label: 'Financiacion', field: 'requiresFinancing' },
              { label: 'Estado', field: 'salesChatStatus' },
            ].map(({ label, field }) => (
              <th
                key={field}
                className={`px-4 py-3 text-left select-none cursor-pointer transition-colors group ${
                  isSorted(field) ? 'text-orange-600' : 'hover:text-orange-500'
                }`}
                onClick={() => onSortChange(field)}
              >
                <span className="inline-flex items-center gap-1">
                  {label}
                  {(isSorted(field) || true) && (
                    <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {isSorted(field) ? (sort.order === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  )}
                </span>
              </th>
            ))}

            <th className="px-4 py-3 text-left">Producto</th>
            <th className="px-4 py-3 text-left">Teléfono</th>
            <th className="px-4 py-3 text-left">Email</th>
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
