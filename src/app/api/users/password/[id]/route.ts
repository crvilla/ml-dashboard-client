import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { faker } from '@faker-js/faker'
import { NextRequest } from 'next/server'

// Función auxiliar para capitalizar
function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = parseInt(params.id)

    if (isNaN(userId)) {
      return NextResponse.json({ error: 'Invalid user ID' }, { status: 400 })
    }

    const user = await prisma.businessUser.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Generar nueva contraseña legible
    const word1 = faker.animal.type().replace(/\s+/g, '')
    const word2 = faker.color.human().replace(/\s+/g, '')
    const number = faker.number.int({ min: 10, max: 99 })
    const newPassword = `${capitalize(word2)}${capitalize(word1)}${number}`

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    // Actualizar usuario
    await prisma.businessUser.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
        changePassword: true
      }
    })

    return NextResponse.json({
      message: 'Password reset successfully',
      userId,
      password: newPassword
    })
  } catch (error) {
    console.error('Error resetting password:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
