// src/app/api/dashboard/salesstatus/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateBusinessUser } from '@/middleware/validateBusinesUser'
import { startOfMonth, format } from 'date-fns'

export async function GET(req: Request) {
  const { user, error } = await validateBusinessUser(req)
  if (error) return error

  const now = new Date()
  const start = startOfMonth(now)

  // Obtener negocios asignados al usuario
  const businesses = await prisma.businessLead.findMany({
    where: {
      users: {
        some: { id: user.id },
      },
    },
    select: { token: true },
  })

  if (businesses.length === 0) {
    return NextResponse.json([])
  }

  // Fechas formateadas para query string
  const from = format(start, 'yyyy-MM-dd')
  const to = format(now, 'yyyy-MM-dd')

  const businessApiUrl = process.env.ML_BUSINESS_API_URL

  const allResults: { name: string; value: number }[] = []

  for (const b of businesses) {
    if (!b.token) continue

    try {
      const res = await fetch(
        `${businessApiUrl}/api/reports/saleschat_status?from=${from}&to=${to}`,
        {
          headers: { 'x-business-token': b.token },
        }
      )

      if (!res.ok) {
        console.error(`Error al consultar business ${b.token}:`, res.statusText)
        continue
      }

      const data = await res.json()
      allResults.push(...data)
    } catch (err) {
      console.error(`Error al conectar con business ${b.token}:`, err)
    }
  }

  // Agregar los resultados por nombre
  const aggregated: Record<string, number> = {}
  for (const r of allResults) {
    aggregated[r.name] = (aggregated[r.name] || 0) + r.value
  }

  const finalResult = Object.entries(aggregated).map(([name, value]) => ({
    name,
    value,
  }))

  return NextResponse.json(finalResult)
}
