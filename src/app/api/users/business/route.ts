import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Authorization token missing' }, { status: 401 })
  }

  const token = authHeader.split(' ')[1]

  // Buscar el usuario por token
  const user = await prisma.businessUser.findFirst({
    where: { token },
    include: {
      businessLeads: {
        select: {
          id: true,
          name: true,
          token: true,
        }
      }
    }
  })

  if (!user) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 })
  }

  return NextResponse.json({ businesses: user.businessLeads })
}
