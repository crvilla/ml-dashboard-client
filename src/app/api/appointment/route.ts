import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { validateBusinessToken } from '@/middleware/validateBusiness'

export async function POST(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError
  const { business } = authError as { business: { id: number } }

  const body = await req.json()
  const { leadId, date, notes, status } = body

  if (!leadId) {
    return NextResponse.json({ error: 'leadId is required' }, { status: 400 })
  }

  try {
    const lead = await prisma.lead.findFirst({
      where: {
        id: leadId,
        businessId: business.id,
      },
    })

    if (!lead) {
      return NextResponse.json({ error: 'Lead not found or unauthorized' }, { status: 404 })
    }

    const existingAppointment = await prisma.appointment.findUnique({
      where: { leadId: lead.id },
    })

    if (existingAppointment) {
      const updated = await prisma.appointment.update({
        where: { leadId: lead.id },
        data: {
          ...(date && { date: new Date(date) }),
          ...(notes && { notes }),
          ...(status && { status }),
        },
      })

      return NextResponse.json({ appointment: updated, updated: true })
    }

    if (!date) {
      return NextResponse.json(
        { error: 'date is required for new appointments' },
        { status: 400 }
      )
    }

    const newAppointment = await prisma.appointment.create({
      data: {
        date: new Date(date),
        notes: notes ?? '',
        status: status ?? 'SCHEDULED',
        lead: { connect: { id: lead.id } },
      },
    })

    return NextResponse.json({ appointment: newAppointment, created: true })
  } catch (error) {
    console.error('Appointment save error:', error)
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
      include: { appointments: true }, // ← nombre del campo inverso en Lead
    })

    if (!lead || lead.businessId !== business.id) {
      return NextResponse.json({ error: 'Unauthorized or not found' }, { status: 404 })
    }

    return NextResponse.json({ appointment: lead.appointments }, { status: 200 })
  } catch (error) {
    console.error('GET appointment error:', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}

