import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { faker } from '@faker-js/faker'

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export async function GET(req: NextRequest) {
  const businessLeadId = req.headers.get('businesslead-id')
  const businessLeadToken = req.headers.get('businesslead-token')

  if (!businessLeadId || !businessLeadToken) {
    return NextResponse.json({ error: 'Missing businesslead-id or businesslead-token' }, { status: 400 })
  }

  try {
    // Primero buscamos solo el token del BusinessLead
    const businessLead = await prisma.businessLead.findUnique({
      where: { id: parseInt(businessLeadId) },
      select: { token: true }
    })

    // Validación de existencia y coincidencia de token
    if (!businessLead || businessLead.token !== businessLeadToken) {
      return NextResponse.json({ error: 'Invalid businessLead or token' }, { status: 401 })
    }

    // Ahora sí, buscamos los usuarios asociados
    const users = await prisma.businessUser.findMany({
      where: {
        businessLeads: {
          some: { id: parseInt(businessLeadId) }
        }
      },
      select: {
        id: true,
        username: true,
        role: {
          select: { name: true }
        },
        createdAt: true
      }
    })

    return NextResponse.json({ users })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { businessId, token, roleName, username } = body

    if (!businessId || !token || !roleName || !username) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const businessIdInt = parseInt(businessId)

    // Validar que el negocio exista y que el token coincida
    const business = await prisma.businessLead.findUnique({
      where: { id: businessIdInt }
    })

    if (!business || business.token !== token) {
      return NextResponse.json({ error: 'Invalid business or token' }, { status: 401 })
    }

    // Buscar el role (ahora RoleLeads)
    const role = await prisma.roleLeads.findUnique({
      where: { name: roleName }
    })

    if (!role) {
      return NextResponse.json({ error: 'Role not found' }, { status: 404 })
    }

    // Generar contraseña legible
    const word1 = faker.animal.type().replace(/\s+/g, '')
    const word2 = faker.color.human().replace(/\s+/g, '')
    const number = faker.number.int({ min: 10, max: 99 })
    const plainPassword = `${capitalize(word2)}${capitalize(word1)}${number}`

    const hashedPassword = await bcrypt.hash(plainPassword, 10)

    // Crear el usuario
    const user = await prisma.businessUser.create({
      data: {
        username,
        password: hashedPassword,
        changePassword: true,
        role: {
          connect: { id: role.id }
        },
        businessLeads: {
          connect: { id: businessIdInt }
        }
      }
    })

    return NextResponse.json({
      message: 'User created successfully',
      userId: user.id,
      password: plainPassword
    })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
