'use client'

import { useEffect, useState } from 'react'
import Filters from './components/Filters'
import LeadsTable from './components/LeadsTable'
import Pagination from './components/Pagination'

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
  requiresFinancing: boolean
  tradeInVehicle: TradeInVehicle | null
  salesChatId: string
  salesChatStatus: string
}

export default function LeadsPage() {
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const leadsPerPage = 50

  const [sort, setSort] = useState({ field: 'createdAt', order: 'desc' })
  const [leads, setLeads] = useState<Lead[]>([])
  const [filters, setFilters] = useState({
    searchTerm: '',
    fromDate: '',
    toDate: '',
  })

  const handleSortChange = (field: string) => {
    setSort((prev) => ({
      field,
      order: prev.field === field ? (prev.order === 'asc' ? 'desc' : 'asc') : 'asc',
    }))
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const fetchLeads = async (pageNumber: number) => {
    setIsLoading(true)

    const params = new URLSearchParams({
      page: pageNumber.toString(),
      limit: leadsPerPage.toString(),
      sortField: sort.field,
      sortOrder: sort.order,
    })

    if (filters.searchTerm) params.append('searchTerm', filters.searchTerm)
    if (filters.fromDate) params.append('fromDate', filters.fromDate)
    if (filters.toDate) params.append('toDate', filters.toDate)

    try {
      const res = await fetch(`/api/business/leads/all?${params.toString()}`, {
        headers: {
          'x-business-token': '013e914527285867069c813676c5560204f38685773a1322',
        },
      })

      if (!res.ok) throw new Error('Error fetching leads')

      const data = await res.json()
      setLeads(data.leads)
      setTotal(data.total)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // Refresca cuando cambian página, filtros o ordenamiento
  useEffect(() => {
    fetchLeads(page)
  }, [page, sort, filters])

  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-orange-600">Leads Calificados</h1>

      <Filters filters={filters} onChange={handleFilterChange} />

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <LeadsTable
            leads={leads}
            sort={sort}
            onSortChange={handleSortChange}
          />

          <Pagination
            page={page}
            total={total}
            perPage={leadsPerPage}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}
