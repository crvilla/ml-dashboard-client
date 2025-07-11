import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, token } = body

    if (!name || !token) {
      return NextResponse.json({ error: 'Name and token are required' }, { status: 400 })
    }

    // Validar si el token ya existe
    const exists = await prisma.businessLead.findUnique({
      where: { token }
    })

    if (exists) {
      return NextResponse.json({ error: 'A business with this token already exists' }, { status: 409 })
    }

    const business = await prisma.businessLead.create({
      data: { name, token }
    })

    return NextResponse.json({ message: 'Business created', business }, { status: 201 })
  } catch (error) {
    console.error('Error creating business:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
