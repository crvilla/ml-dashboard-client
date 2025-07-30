import { prisma } from '@/lib/prisma'
import { validateBusinessUser } from '@/middleware/validateBusinesUser'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  // Validar autenticación primero
  const result = await validateBusinessUser(req)

  if ('error' in result) {
    return result.error
  }

  const user = result.user

  // Extraer el ID de la URL manualmente
  const url = new URL(req.url)
  const segments = url.pathname.split('/')
  const idSegment = segments[segments.length - 1]
  const businessId = parseInt(idSegment)

  if (isNaN(businessId)) {
    return NextResponse.json({ error: 'Invalid business ID' }, { status: 400 })
  }

  const business = await prisma.businessLead.findUnique({
    where: { id: businessId },
    select: {
      id: true,
      name: true,
      token: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  if (!business) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 })
  }

  return NextResponse.json({ business, user })
}
