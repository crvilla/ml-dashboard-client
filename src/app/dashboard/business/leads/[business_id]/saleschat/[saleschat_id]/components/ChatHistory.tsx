'use client'

import { useEffect, useRef } from 'react'
import { Bot, User } from 'lucide-react' // importamos los íconos

type Message = {
  id: number
  content: string
  sender: 'AI' | 'USER'
  createdAt: string
}

interface Props {
  messages: Message[]
}

export default function ChatHistory({ messages }: Props) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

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
            <div
              className={`flex items-center justify-center rounded-full w-10 h-10 shrink-0 ${
                isAI ? 'bg-orange-600 text-white' : 'bg-gray-400 text-white'
              }`}
            >
              {isAI ? <Bot size={20} /> : <User size={20} />}
            </div>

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

