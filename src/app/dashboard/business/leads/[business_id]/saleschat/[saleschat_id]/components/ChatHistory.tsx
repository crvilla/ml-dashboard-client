'use client'

import { useEffect, useState, useRef } from 'react'
import { Bot, User } from 'lucide-react' // importamos los íconos

type Message = {
  id: number
  content: string
  sender: 'AI' | 'USER'
  createdAt: string
}

interface Props {
  businessId: number
  salesChatId: number
  businessToken: string
}

export default function ChatHistory({ businessId, salesChatId, businessToken }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function fetchMessages() {
      setLoadingMessages(true)
      setError(null)

      try {
        const res = await fetch(
          `/api/business/leads/all/messages?saleschat_id=${salesChatId}&business_id=${businessId}`,
          {
            headers: { 'x-business-token': businessToken },
          }
        )

        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error ?? 'Error al obtener mensajes')
        }

        const data = await res.json()
        setMessages(data.messages ?? [])
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('Error inesperado al obtener mensajes')
        }
      } finally {
        setLoadingMessages(false)
      }
    }

    if (businessId && salesChatId && businessToken) {
      fetchMessages()
    }
  }, [businessId, salesChatId, businessToken])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (loadingMessages) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="w-10 h-10 border-4 border-orange-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error) {
    return <p className="text-red-600 p-2">Error: {error}</p>
  }

  return (
    <div className="flex flex-col gap-3 overflow-y-auto max-h-[calc(100vh-100px)]">
      {messages.map(({ id, content, sender, createdAt }) => {
        const isAI = sender === 'AI'
        return (
          <div
            key={id}
            className={`flex items-start max-w-[70%] ${
              isAI ? 'self-start flex-row' : 'self-end flex-row-reverse'
            }`}
          >
            {/* Círculo con ícono */}
            <div
              className={`flex items-center justify-center rounded-full w-10 h-10 shrink-0 ${
                isAI ? 'bg-orange-600 text-white' : 'bg-gray-400 text-white'
              }`}
            >
              {isAI ? <Bot size={20} /> : <User size={20} />}
            </div>

            {/* Mensaje */}
            <div
              className={`ml-3 mr-3 p-3 rounded-lg whitespace-pre-line break-words ${
                isAI ? 'bg-orange-100 text-orange-900' : 'bg-gray-200 text-gray-800'
              }`}
              style={{ wordBreak: 'break-word' }}
            >
              <div className="text-xs mb-1 font-mono text-gray-500">
                {new Date(createdAt).toLocaleString()}
              </div>
              {content}
            </div>
          </div>
        )
      })}
      <div ref={messagesEndRef} />
    </div>
  )
}
