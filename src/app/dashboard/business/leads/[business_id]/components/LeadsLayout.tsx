'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Filters from './Filters'
import LeadsTable from './LeadsTable'
import Pagination from './Pagination'
import { Lead, Sort } from '../../types'


export default function LeadsLayout() {
  const { business_id } = useParams() as { business_id: string }

  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [businessToken, setBusinessToken] = useState<string | null>(null)
  const leadsPerPage = 50

  const [sort, setSort] = useState<Sort>({
    field: 'createdAt',
    order: 'desc',
  })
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

  const fetchBusinessToken = async () => {
    const tokenMatch = document.cookie.match(/authToken=([^;]+)/)
    const authToken = tokenMatch?.[1]
    if (!authToken) return

    try {
      const res = await fetch(`/api/business/id/${business_id}`, {
        headers: { Authorization: `Bearer ${authToken}` },
      })

      if (!res.ok) {
        console.error('No se pudo obtener el token del negocio')
        return
      }

      const data = await res.json()
      setBusinessToken(data.business.token)
    } catch (err) {
      console.error('Error al obtener el token del negocio:', err)
    }
  }

  const fetchLeads = async (pageNumber: number, token: string) => {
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
        headers: { 'x-business-token': token },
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

  useEffect(() => {
    fetchBusinessToken()
  }, [business_id])

  useEffect(() => {
    if (businessToken) {
      fetchLeads(page, businessToken)
    }
  }, [page, sort, filters, businessToken])

  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-orange-600">Leads Calificados</h1>

      {businessToken && (
        <Filters
          filters={filters}
          onChange={handleFilterChange}
          isLoading={isLoading}
          businessToken={businessToken}
        />
      )}

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {businessToken && (
            <LeadsTable
              leads={leads}
              sort={sort}
              onSortChange={handleSortChange}
              businessToken={businessToken}
            />
          )}

          <Pagination page={page} total={total} perPage={leadsPerPage} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
