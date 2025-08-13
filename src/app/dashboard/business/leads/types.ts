export type TradeInVehicle = {
  name: string | null
  brand: string | null
  model: string | null
  chassis: string | null
}

export type Lead = {
  id: number
  businessId: number
  name: string | null
  fullName: string | null
  email: string | null
  phone: string
  documentNumber: string | null
  searchTerm: string | null
  leadType: string | null
  productInterestSummary: string | null
  createdAt: string
  requiresFinancing: boolean
  willingToQualify: boolean
  hasTradeInVehicle: boolean
  calledClient: boolean
  tradeInVehicle: TradeInVehicle | null
  salesChatId: string
  salesChatStatus: string
}

export type Sort = {
  field: string
  order: 'asc' | 'desc'
}
export type Appointment = {
  date: string
  time: string
  advisor: string
}


