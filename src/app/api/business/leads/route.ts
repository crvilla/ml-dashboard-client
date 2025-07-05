import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateBusinessToken } from '@/middleware/validateBusiness'

export async function GET(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError

  const { business } = authError as { business: { id: number } }

  const url = new URL(req.url)
  const leadType = url.searchParams.get('leadType')
  const name = url.searchParams.get('name')
  const documentNumber = url.searchParams.get('documentNumber')
  const productInterestSummary = url.searchParams.get('productInterestSummary')

  const leads = await prisma.lead.findMany({
    where: {
      businessId: business.id,
      ...(leadType ? { leadType: { contains: leadType, mode: 'insensitive' } } : {}),
      ...(name ? { name: { contains: name, mode: 'insensitive' } } : {}),
      ...(documentNumber ? { documentNumber: { contains: documentNumber } } : {}),
      ...(productInterestSummary
        ? { productInterestSummary: { contains: productInterestSummary, mode: 'insensitive' } }
        : {}),
    },
    include: {
      tradeInVehicle: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return NextResponse.json(leads)
}
