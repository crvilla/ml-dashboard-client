import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateBusinessToken } from '@/middleware/validateBusiness'
import { Prisma } from '@prisma/client'

export async function GET(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError

  const { business } = authError as { business: { id: number; token: string } }

  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page') || '1', 10)
  const limit = parseInt(searchParams.get('limit') || '50', 10)
  const skip = (page - 1) * limit

  const searchTerm = searchParams.get('searchTerm') || ''
  const fromDate = searchParams.get('fromDate') || ''
  const toDate = searchParams.get('toDate') || ''
  const sortField = searchParams.get('sortField') || 'createdAt'
  const sortOrder = searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc'
  const apiUrl = process.env.ML_BUSINESS_API_URL

  // Inicializamos filtros
  const where: Prisma.LeadWhereInput = {
  businessId: business.id,
}

  // Filtro de búsqueda general
  if (searchTerm.trim() !== '') {
    where.OR = [
      { name: { contains: searchTerm, mode: 'insensitive' } },
      { fullName: { contains: searchTerm, mode: 'insensitive' } },
      { email: { contains: searchTerm, mode: 'insensitive' } },
      { phone: { contains: searchTerm, mode: 'insensitive' } },
      { documentNumber: { contains: searchTerm, mode: 'insensitive' } },
    ]
  }

  // Filtros por fecha
  if (fromDate.trim() !== '' || toDate.trim() !== '') {
    where.createdAt = {}

    if (fromDate.trim() !== '') {
      const from = new Date(fromDate)
      from.setHours(0, 0, 0, 0)
      where.createdAt.gte = from
      console.log('[FROM]', from.toISOString())
    }

    if (toDate.trim() !== '') {
      const to = new Date(toDate)
      to.setHours(23, 59, 59, 999)
      where.createdAt.lte = to
      console.log('[TO]', to.toISOString())
    }
  }

  // Log completo del filtro final
  console.log('[WHERE CLAUSE]', JSON.stringify(where, null, 2))

  try {
    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        include: { tradeInVehicle: true },
        orderBy: { [sortField]: sortOrder },
        skip,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ])

    console.log(`[LEADS FOUND]: ${leads.length}`)
    console.log(`[TOTAL COUNT]: ${total}`)
    // Enriquecer leads con estado de chat
    const enrichedLeads = await Promise.all(
      leads.map(async (lead) => {
        const url = `${apiUrl}/api/saleschat/${lead.salesChatId}`
        const headers = { 'x-business-token': business.token }
        try {
          const res = await fetch(url, {
            method: 'GET',
            headers,
          })
          const text = await res.text()
          if (!res.ok) {
            return { ...lead, salesChatStatus: 'Error' }
          }
          const externalData = JSON.parse(text)
          const status = externalData?.salesChat?.status ?? 'Sin estado'
          return { ...lead, salesChatStatus: status }
        } catch (error) {
          console.error('❌ Error fetching salesChat status:', error)
          return { ...lead, salesChatStatus: 'Error' }
        }
      })
    )
    return NextResponse.json({ leads: enrichedLeads, total })
  } catch (error) {
    console.error('❌ Error al obtener leads:', error)
    return NextResponse.json({ error: 'Algo salió mal al cargar los leads' }, { status: 500 })
  }
}
