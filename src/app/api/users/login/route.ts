import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { randomBytes } from 'crypto'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required' }, { status: 400 })
  }

  const user = await prisma.businessUser.findUnique({
    where: { username },
    include: {
      businessLeads: true,
      role: true
    }
  })

  if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  // Generamos un token simple (puedes cambiar por JWT si prefieres)
  const token = randomBytes(32).toString('hex')

  // Guardamos el token en el usuario
  await prisma.businessUser.update({
    where: { id: user.id },
    data: { token }
  })

  return NextResponse.json({
    id: user.id,
    username: user.username,
    role: user.role?.name,
    token,
    businessLeadIds: user.businessLeads.map(lead => lead.id)
  })
}
