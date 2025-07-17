import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { validateBusinessToken } from '@/middleware/validateBusiness'

export async function POST(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError

  const { business } = authError as { business: { id: number } }
  const body = await req.json()

  const {
    salesChatId,
    name,
    fullName,
    email,
    phone,
    phoneContact,
    documentNumber,
    searchTerm,
    leadType,
    requiresFinancing,
    willingToQualify,
    hasTradeInVehicle,
    productInterestSummary,
    calledClient,
  } = body

  if (!salesChatId || !phone) {
    return NextResponse.json(
      { error: 'salesChatId and phone are required' },
      { status: 400 }
    )
  }

  try {
    const existingLead = await prisma.lead.findUnique({
      where: { salesChatId },
    })

    if (existingLead) {
      const updated = await prisma.lead.update({
        where: { salesChatId },
        data: {
          name: name ?? existingLead.name,
          fullName: fullName ?? existingLead.fullName,
          email: email ?? existingLead.email,
          phone: phone ?? existingLead.phone,
          phoneContact: phoneContact ?? existingLead.phoneContact,
          documentNumber: documentNumber ?? existingLead.documentNumber,
          searchTerm: searchTerm ?? existingLead.searchTerm,
          leadType: leadType ?? existingLead.leadType,
          requiresFinancing:
            requiresFinancing ?? existingLead.requiresFinancing,
          willingToQualify:
            willingToQualify ?? existingLead.willingToQualify,
          hasTradeInVehicle:
            hasTradeInVehicle ?? existingLead.hasTradeInVehicle,
          productInterestSummary:
            productInterestSummary ?? existingLead.productInterestSummary,
          calledClient: calledClient ?? existingLead.calledClient,
        },
      })

      return NextResponse.json({ lead: updated, updated: true })
    }

    const newLead = await prisma.lead.create({
      data: {
        salesChatId,
        name,
        fullName,
        email,
        phone,
        phoneContact,
        documentNumber,
        searchTerm,
        leadType,
        requiresFinancing: requiresFinancing ?? false,
        willingToQualify: willingToQualify ?? false,
        hasTradeInVehicle: hasTradeInVehicle ?? false,
        productInterestSummary,
        calledClient: calledClient ?? false,
        business: {
          connect: { id: business.id },
        },
      },
    })

    return NextResponse.json({ lead: newLead, created: true })
  } catch (error) {
    console.error('Lead save error:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError

  const { business } = authError as { business: { id: number } }

  const url = new URL(req.url)
  const salesChatId = url.searchParams.get('salesChatId')

  if (!salesChatId) {
    return NextResponse.json(
      { error: 'salesChatId is required' },
      { status: 400 }
    )
  }

  try {
    const lead = await prisma.lead.findUnique({
      where: { salesChatId },
      include: {
        tradeInVehicle: true,
        business: true,
      },
    })

    if (!lead || lead.businessId !== business.id) {
      return NextResponse.json(
        { status: 'not_created', lead: null },
        { status: 200 }
      )
    }

    return NextResponse.json(
      { status: 'created', lead },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error fetching lead:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}

