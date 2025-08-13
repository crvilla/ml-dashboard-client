import { NextRequest, NextResponse } from 'next/server'
import { validateBusinessToken } from '@/middleware/validateBusiness'

export async function GET(req: NextRequest) {
  console.log('[API] GET /business/leads/all/messages - Start')

  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) {
    console.log('[API] Token inválido o error:', authError)
    return authError
  }

  const { business } = authError as { business: { id: number; token: string } }
  console.log('[API] Negocio autenticado:', business.id)

  const { searchParams } = new URL(req.url)
  const salesChatIdParam = searchParams.get('saleschat_id')
  const businessIdParam = searchParams.get('business_id')
  console.log('[API] Params:', { salesChatIdParam, businessIdParam })

  if (!salesChatIdParam || !businessIdParam) {
    console.log('[API] Error: saleschat_id y business_id son requeridos')
    return NextResponse.json({ error: 'saleschat_id y business_id son requeridos' }, { status: 400 })
  }

  const salesChatId = parseInt(salesChatIdParam)
  const businessId = parseInt(businessIdParam)

  if (isNaN(salesChatId) || isNaN(businessId)) {
    console.log('[API] Error: IDs inválidos')
    return NextResponse.json({ error: 'IDs inválidos' }, { status: 400 })
  }

  if (businessId !== business.id) {
    console.log('[API] Error: business_id no coincide con negocio autenticado')
    return NextResponse.json({ error: 'business_id no coincide con negocio autenticado' }, { status: 403 })
  }

  const apiUrl = process.env.ML_BUSINESS_API_URL
  if (!apiUrl) {
    console.log('[API] Error: ML_BUSINESS_API_URL no configurada')
    return NextResponse.json({ error: 'ML_BUSINESS_API_URL no configurada' }, { status: 500 })
  }

  try {
    console.log('[API] Llamando API externa:', `${apiUrl}/api/saleschat/${salesChatId}`)

    const res = await fetch(`${apiUrl}/api/saleschat/${salesChatId}`, {
      method: 'GET',
      headers: { 'x-business-token': business.token },
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.log('[API] Error en API externa:', res.status, errorText)
      return NextResponse.json({ error: 'Error al obtener datos de la API externa', details: errorText }, { status: res.status })
    }

    const data = await res.json()
    console.log('[API] Datos recibidos de API externa:', data)

    return NextResponse.json({ messages: data.salesChat?.messages || [], salesChat: data.salesChat })
  } catch (error) {
    console.error('[API] ❌ Error al llamar API externa de mensajes:', error)
    return NextResponse.json({ error: 'Error interno al obtener mensajes' }, { status: 500 })
  }

}
