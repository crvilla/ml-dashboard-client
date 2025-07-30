import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function validateBusinessUser(req: Request) {
  const authHeader = req.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      error: NextResponse.json({ error: 'Authorization token missing' }, { status: 401 }),
    }
  }

  const token = authHeader.split(' ')[1]

  const user = await prisma.businessUser.findFirst({
    where: { token },
  })

  if (!user) {
    return {
      error: NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 }),
    }
  }

  // Devuelve el usuario autenticado si todo está bien
  return { user }
}
