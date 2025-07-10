import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateBusinessToken } from '@/middleware/validateBusiness'
import ExcelJS from 'exceljs'
import { Prisma } from '@prisma/client'

export async function GET(req: NextRequest) {
  const authError = await validateBusinessToken(req)
  if (authError && 'status' in authError) return authError

  const { business } = authError as { business: { id: number; token: string } }

  const { searchParams } = new URL(req.url)
  const searchTerm = searchParams.get('searchTerm') || ''
  const fromDate = searchParams.get('fromDate') || ''
  const toDate = searchParams.get('toDate') || ''

  const hasFilters = !!searchTerm || !!fromDate || !!toDate
  const maxExport = hasFilters ? 200 : 100

  const where: Prisma.LeadWhereInput = {
    businessId: business.id,
  }

  if (searchTerm.trim() !== '') {
    where.OR = [
      { name: { contains: searchTerm, mode: 'insensitive' } },
      { fullName: { contains: searchTerm, mode: 'insensitive' } },
      { email: { contains: searchTerm, mode: 'insensitive' } },
      { phone: { contains: searchTerm, mode: 'insensitive' } },
      { documentNumber: { contains: searchTerm, mode: 'insensitive' } },
    ]
  }

  if (fromDate || toDate) {
    where.createdAt = {}
    if (fromDate) {
      const from = new Date(fromDate)
      from.setHours(0, 0, 0, 0)
      where.createdAt.gte = from
    }
    if (toDate) {
      const to = new Date(toDate)
      to.setHours(23, 59, 59, 999)
      where.createdAt.lte = to
    }
  }

  try {
    const leads = await prisma.lead.findMany({
      where,
      include: { tradeInVehicle: true },
      orderBy: { createdAt: 'desc' },
      take: maxExport,
    })

    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet('Leads')

    // Encabezados
    sheet.columns = [
      { header: 'Nombre', key: 'name', width: 20 },
      { header: 'Nombre Completo', key: 'fullName', width: 25 },
      { header: 'Email', key: 'email', width: 25 },
      { header: 'Teléfono', key: 'phone', width: 15 },
      { header: 'Documento', key: 'documentNumber', width: 20 },
      { header: 'Lead Type', key: 'leadType', width: 15 },
      { header: '¿Financia?', key: 'requiresFinancing', width: 15 },
      { header: '¿Califica?', key: 'willingToQualify', width: 15 },
      { header: 'Parte de pago', key: 'hasTradeInVehicle', width: 15 },
      { header: 'Llamado', key: 'calledClient', width: 10 },
      { header: 'Producto', key: 'productInterestSummary', width: 25 },
      { header: 'Fecha creación', key: 'createdAt', width: 20 },
      { header: 'Vehículo nombre', key: 'vehicle_name', width: 20 },
      { header: 'Vehículo marca', key: 'vehicle_brand', width: 15 },
      { header: 'Vehículo modelo', key: 'vehicle_model', width: 15 },
      { header: 'Vehículo chasis', key: 'vehicle_chassis', width: 20 },
      { header: 'Vehículo año', key: 'vehicle_year', width: 10 },
    ]

    // Filas
    leads.forEach((lead) => {
      sheet.addRow({
        name: lead.name || '',
        fullName: lead.fullName || '',
        email: lead.email || '',
        phone: lead.phone || '',
        documentNumber: lead.documentNumber || '',
        leadType: lead.leadType || '',
        requiresFinancing: lead.requiresFinancing ? 'Sí' : 'No',
        willingToQualify: lead.willingToQualify ? 'Sí' : 'No',
        hasTradeInVehicle: lead.hasTradeInVehicle ? 'Sí' : 'No',
        calledClient: lead.calledClient ? 'Sí' : 'No',
        productInterestSummary: lead.productInterestSummary || '',
        createdAt: new Date(lead.createdAt).toLocaleDateString('es-CO'),
        vehicle_name: lead.tradeInVehicle?.name || '',
        vehicle_brand: lead.tradeInVehicle?.brand || '',
        vehicle_model: lead.tradeInVehicle?.model || '',
        vehicle_chassis: lead.tradeInVehicle?.chassis || '',
        vehicle_year: lead.tradeInVehicle?.year || '',
      })
    })

    const buffer = await workbook.xlsx.writeBuffer()

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename=leads.xlsx',
      },
    })
  } catch (error) {
    console.error('❌ Error exportando leads:', error)
    return NextResponse.json({ error: 'Error generando Excel' }, { status: 500 })
  }
}
