type FiltersProps = {
  filters: {
    searchTerm: string
    fromDate: string
    toDate: string
  }
  onChange: (key: string, value: string) => void
}

export default function Filters({ filters, onChange }: FiltersProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <input
        type="text"
        placeholder="Buscar"
        className="border border-gray-300 p-2 rounded text-sm"
        value={filters.searchTerm}
        onChange={(e) => onChange('searchTerm', e.target.value)}
      />
      <input
        type="date"
        className="border border-gray-300 p-2 rounded text-sm"
        value={filters.fromDate}
        onChange={(e) => onChange('fromDate', e.target.value)}
      />
      <input
        type="date"
        className="border border-gray-300 p-2 rounded text-sm"
        value={filters.toDate}
        onChange={(e) => onChange('toDate', e.target.value)}
      />
    </div>
  )
}
