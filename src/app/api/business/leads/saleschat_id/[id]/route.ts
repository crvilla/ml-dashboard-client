import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateBusinessToken } from '@/middleware/validateBusiness'

export async function GET(req: NextRequest) {
  console.log('[API] GET /business/leads/saleschat_id/[id] - Start')

  // Validar token y obtener negocio autenticado
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) {
    console.log('[API] Token inválido o error:', authError)
    return authError
  }

  const { business } = authError as { business: { id: number; token: string } }
  console.log('[API] Negocio autenticado:', business.id)

  // Extraer saleschat_id desde ruta
  const url = new URL(req.url)
  const pathSegments = url.pathname.split('/')
  const salesChatId = pathSegments[pathSegments.length - 1]

  if (!salesChatId || typeof salesChatId !== 'string') {
    console.log('[API] Error: salesChatId inválido')
    return NextResponse.json({ error: 'salesChatId inválido' }, { status: 400 })
  }

  try {
    const lead = await prisma.lead.findUnique({
      where: { salesChatId }, // Buscar por salesChatId
      include: {
        tradeInVehicle: true,
      },
    })

    if (!lead) {
      return NextResponse.json({ error: 'Lead no encontrado' }, { status: 404 })
    }

    // Validar que el lead pertenece al negocio autenticado
    if (lead.businessId !== business.id) {
      return NextResponse.json({ error: 'No autorizado para ver este lead' }, { status: 403 })
    }

    // Responder con info del lead
    return NextResponse.json({ lead })
  } catch (error) {
    console.error('[API] Error al obtener lead por salesChatId:', error)
    return NextResponse.json({ error: 'Error interno al obtener lead' }, { status: 500 })
  }
}
