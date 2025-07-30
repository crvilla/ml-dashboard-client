import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { startOfMonth } from 'date-fns'
import { validateBusinessUser } from '@/middleware/validateBusinesUser'

export async function GET(req: Request) {
  const { user, error } = await validateBusinessUser(req)
  if (error) return error

  const now = new Date()
  const start = startOfMonth(now)

  // Obtener IDs de los negocios asignados al usuario
  const businesses = await prisma.businessLead.findMany({
    where: {
      users: {
        some: {
          id: user.id,
        },
      },
    },
    select: {
      id: true,
    },
  })

  const businessIds = businesses.map(b => b.id)

  if (businessIds.length === 0) {
    return NextResponse.json({
      requiresFinancingCount: 0,
      willingToQualifyCount: 0,
      hasTradeInVehicleCount: 0,
      calledClientCount: 0,
      allFalseCount: 0,
    })
  }

  const [requiresFinancingCount, willingToQualifyCount, hasTradeInVehicleCount, calledClientCount, allFalseCount] = await Promise.all([
    prisma.lead.count({
      where: {
        requiresFinancing: true,
        createdAt: {
          gte: start,
          lte: now,
        },
        businessId: { in: businessIds },
      },
    }),
    prisma.lead.count({
      where: {
        willingToQualify: true,
        createdAt: {
          gte: start,
          lte: now,
        },
        businessId: { in: businessIds },
      },
    }),
    prisma.lead.count({
      where: {
        hasTradeInVehicle: true,
        createdAt: {
          gte: start,
          lte: now,
        },
        businessId: { in: businessIds },
      },
    }),
    prisma.lead.count({
      where: {
        calledClient: true,
        createdAt: {
          gte: start,
          lte: now,
        },
        businessId: { in: businessIds },
      },
    }),
    prisma.lead.count({
      where: {
        requiresFinancing: false,
        willingToQualify: false,
        hasTradeInVehicle: false,
        calledClient: false,
        createdAt: {
          gte: start,
          lte: now,
        },
        businessId: { in: businessIds },
      },
    }),
  ])

  return NextResponse.json({
    requiresFinancingCount,
    willingToQualifyCount,
    hasTradeInVehicleCount,
    calledClientCount,
    allFalseCount,
  })
}
