import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { validateBusinessToken } from '@/middleware/validateBusiness'

export async function POST(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError
  const { business } = authError as { business: { id: number } }

  const body = await req.json()
  const { leadId, salesChatId, name, brand, model, chassis, year } = body

  if (!leadId && !salesChatId) {
    return NextResponse.json({ error: 'leadId or salesChatId is required' }, { status: 400 })
  }

  try {
    const lead = await prisma.lead.findFirst({
      where: {
        ...(leadId ? { id: leadId } : { salesChatId }),
        businessId: business.id,
      },
    })

    if (!lead) {
      return NextResponse.json({ error: 'Lead not found or unauthorized' }, { status: 404 })
    }

    const existingVehicle = await prisma.tradeInVehicle.findFirst({
      where: { lead: { id: lead.id } },
    })

    if (existingVehicle) {
      const updated = await prisma.tradeInVehicle.update({
        where: { id: existingVehicle.id },
        data: {
          name: name ?? existingVehicle.name,
          brand: brand ?? existingVehicle.brand,
          model: model ?? existingVehicle.model,
          chassis: chassis ?? existingVehicle.chassis,
          year: year ?? existingVehicle.year,
        },
      })

      return NextResponse.json({ tradeInVehicle: updated, updated: true })
    }

    const newVehicle = await prisma.tradeInVehicle.create({
      data: {
        name: name ?? '',
        brand: brand ?? '',
        model: model ?? '',
        chassis: chassis ?? '',
        year: year ?? null,
        lead: { connect: { id: lead.id } },
      },
    })

    return NextResponse.json({ tradeInVehicle: newVehicle, created: true })
  } catch (error) {
    console.error('TradeInVehicle save error:', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError
  const { business } = authError as { business: { id: number } }

  const url = new URL(req.url)
  const leadId = url.searchParams.get('leadId')

  if (!leadId) {
    return NextResponse.json({ error: 'leadId is required' }, { status: 400 })
  }

  try {
    const lead = await prisma.lead.findUnique({
      where: { id: parseInt(leadId) },
      include: { tradeInVehicle: true },
    })

    if (!lead || lead.businessId !== business.id) {
      return NextResponse.json({ error: 'Unauthorized or not found' }, { status: 404 })
    }

    return NextResponse.json({ tradeInVehicle: lead.tradeInVehicle }, { status: 200 })
  } catch (error) {
    console.error('GET tradeInVehicle error:', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
