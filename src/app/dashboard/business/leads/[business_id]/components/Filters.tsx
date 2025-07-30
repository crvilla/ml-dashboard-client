type FiltersProps = {
  filters: {
    searchTerm: string
    fromDate: string
    toDate: string
  }
  onChange: (key: string, value: string) => void
  isLoading: boolean
  businessToken: string
}


export default function Filters({ filters, onChange, isLoading, businessToken }: FiltersProps) {

  const handleDownload = async () => {
    const params = new URLSearchParams()

    if (filters.searchTerm) params.append('searchTerm', filters.searchTerm)
    if (filters.fromDate) params.append('fromDate', filters.fromDate)
    if (filters.toDate) params.append('toDate', filters.toDate)

    try {
      const res = await fetch(`/api/business/leads/export?${params.toString()}`, {
        headers: {
          'x-business-token': businessToken,
        },
      })

      if (!res.ok) throw new Error('Error descargando archivo')

      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'leads.xlsx'
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('❌ Error exportando:', err)
      alert('Error exportando leads')
    }
  }

  return (
    <div className="flex flex-wrap gap-4 mb-6 items-end">
      <div className="flex flex-col flex-grow min-w-[200px]">
        <label className="text-sm font-medium text-gray-800 mb-1">Buscar</label>
        <input
          disabled={isLoading}
          type="text"
          placeholder="Nombre, correo, teléfono, etc."
          className="border border-gray-300 p-2 rounded text-sm"
          value={filters.searchTerm}
          onChange={(e) => onChange('searchTerm', e.target.value)}
        />
      </div>

      <div className="flex flex-col w-[140px]">
        <label className="text-sm font-medium text-gray-800 mb-1">Desde</label>
        <input
          disabled={isLoading}
          type="date"
          className="border border-gray-300 p-2 rounded text-sm"
          value={filters.fromDate}
          onChange={(e) => onChange('fromDate', e.target.value)}
        />
      </div>

      <div className="flex flex-col w-[140px]">
        <label className="text-sm font-medium text-gray-800 mb-1">Hasta</label>
        <input
          disabled={isLoading}
          type="date"
          className="border border-gray-300 p-2 rounded text-sm"
          value={filters.toDate}
          onChange={(e) => onChange('toDate', e.target.value)}
        />
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-medium text-transparent mb-1">Descargar</label>
        <button
          onClick={handleDownload}
          disabled={isLoading}
          className={`bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          Descargar Excel
        </button>

      </div>
    </div>
  )
}
