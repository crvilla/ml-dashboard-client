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
    email,
    phone,
    documentNumber,
    searchTerm,
    leadType,
    requiresFinancing,
    willingToQualify,
    hasTradeInVehicle,
    productInterestSummary,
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
          email: email ?? existingLead.email,
          phone: phone ?? existingLead.phone,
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
        },
      })

      return NextResponse.json({ lead: updated, updated: true })
    }

    const newLead = await prisma.lead.create({
      data: {
        salesChatId,
        name,
        email,
        phone,
        documentNumber,
        searchTerm,
        leadType,
        requiresFinancing: requiresFinancing ?? false,
        willingToQualify: willingToQualify ?? false,
        hasTradeInVehicle: hasTradeInVehicle ?? false,
        productInterestSummary,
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
