'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import LeadInfoPanel from './LeadInfoPanel'
import ChatHistory from './ChatHistory'


type LeadInfo = {
  fullName: string
  documentNumber: string
  email: string
  phone: string
  leadType: string
  status: string
  salesChatStatus: string
}

export default function SalesChatLayout() {
  const { business_id, saleschat_id } = useParams() as { business_id: string; saleschat_id: string }
  const businessId = Number(business_id)
  const salesChatId = Number(saleschat_id)

  const [businessToken, setBusinessToken] = useState<string | null>(null)
  const [loadingToken, setLoadingToken] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const lead: LeadInfo = {
    fullName: 'Juan Pérez',
    documentNumber: '12345678',
    email: 'juan@example.com',
    phone: '+1234567890',
    leadType: 'Interesado',
    status: 'En contacto',
    salesChatStatus: 'Activo',
  }

  // Obtener businessToken desde cookie + fetch
  useEffect(() => {
    async function fetchBusinessToken() {
      setLoadingToken(true)
      setError(null)

      const tokenMatch = document.cookie.match(/authToken=([^;]+)/)
      const authToken = tokenMatch?.[1]

      if (!authToken) {
        setError('No se encontró token de autenticación en cookies')
        setLoadingToken(false)
        return
      }

      try {
        const res = await fetch(`/api/business/id/${businessId}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        })

        if (!res.ok) {
          setError('No se pudo obtener el token del negocio')
          setLoadingToken(false)
          return
        }

        const data = await res.json()
        setBusinessToken(data.business.token)
      } catch (err) {
        console.log(err)
        setError('Error al obtener el token del negocio')
      } finally {
        setLoadingToken(false)
      }
    }

    if (businessId) {
      fetchBusinessToken()
    }
  }, [businessId])

  if (loadingToken) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error) {
    return <p className="p-4 text-red-600">Error: {error}</p>
  }

  if (!businessToken) {
    return <p className="p-4 text-red-600">No se encontró token del negocio</p>
  }

  return (
    <div className="flex h-screen p-4 gap-4 bg-gray-50">
      <section className="flex flex-col flex-grow max-w-3xl w-full bg-white rounded shadow overflow-y-auto p-4">
        <h2 className="text-center text-orange-600 font-bold text-2xl mb-6">Historial de mensajes</h2>
        <ChatHistory businessId={businessId} salesChatId={salesChatId} businessToken={businessToken} />
      </section>

      <LeadInfoPanel lead={lead} />
    </div>
  )
}
