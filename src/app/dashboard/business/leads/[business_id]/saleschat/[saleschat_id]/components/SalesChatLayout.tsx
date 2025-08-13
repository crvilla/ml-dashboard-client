'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

import ChatHistory from './ChatHistory'
import LeadInfoPanel from './LeadInfoPanel'
import { Lead as LeadInfo, Message } from '../../../../types'

export default function SalesChatLayout() {
  const { business_id, saleschat_id } = useParams() as { business_id: string; saleschat_id: string }
  const businessId = Number(business_id)

  const [businessToken, setBusinessToken] = useState<string | null>(null)
  const [loadingToken, setLoadingToken] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [lead, setLead] = useState<LeadInfo | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loadingData, setLoadingData] = useState(true)

  // Obtener token del negocio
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

  useEffect(() => {
    async function fetchLeadAndMessages() {
      if (!businessToken) return
      setLoadingData(true)
      setError(null)

      try {
        // Fetch lead info por salesChatId (string)
        const leadRes = await fetch(`/api/business/leads/saleschat_id/${saleschat_id}`, {
          headers: { 'x-business-token': businessToken },
        })

        if (!leadRes.ok) {
          const data = await leadRes.json()
          throw new Error(data.error ?? 'Error al obtener lead')
        }

        const leadData = await leadRes.json()
        const leadFromApi: LeadInfo = leadData.lead

        // Fetch mensajes + salesChat status
        const msgRes = await fetch(
          `/api/business/leads/all/messages?saleschat_id=${saleschat_id}&business_id=${businessId}`,
          {
            headers: { 'x-business-token': businessToken },
          }
        )

        if (!msgRes.ok) {
          const data = await msgRes.json()
          throw new Error(data.error ?? 'Error al obtener mensajes')
        }

        const msgData = await msgRes.json()

        setLead({
          ...leadFromApi,
          salesChatStatus: msgData.salesChat?.status || 'ACTIVE',
        })

        setMessages(msgData.messages || [])
      } catch (err) {
        if (err instanceof Error) setError(err.message)
        else setError('Error inesperado')
      } finally {
        setLoadingData(false)
      }
    }

    if (businessToken && saleschat_id && businessId) {
      fetchLeadAndMessages()
    }
  }, [businessToken, saleschat_id, businessId])


  if (loadingToken || loadingData) {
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

  if (!lead) {
    return <p className="p-4 text-red-600">No se encontró información del lead</p>
  }

  return (
    <div className="flex h-screen p-4 gap-4 bg-gray-50">
      <section className="flex flex-col flex-grow max-w-3xl w-full bg-white rounded shadow overflow-y-auto p-4">
        <h2 className="text-center text-orange-600 font-bold text-2xl mb-6">Historial de mensajes</h2>
        <ChatHistory messages={messages} />
      </section>

   
      <LeadInfoPanel lead={lead} />

    </div>
  )
}
