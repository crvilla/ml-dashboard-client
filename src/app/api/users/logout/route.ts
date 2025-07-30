import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization')

  if (!authHeader) {
    return NextResponse.json({ error: 'Token is required' }, { status: 400 })
  }

  const token = authHeader.replace('Bearer ', '')

  const user = await prisma.businessUser.findFirst({
    where: { token }
  })

  if (!user) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }

  await prisma.businessUser.update({
    where: { id: user.id },
    data: { token: null }
  })

  return NextResponse.json({ message: 'Logged out successfully' })
}

