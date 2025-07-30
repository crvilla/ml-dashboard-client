// src/app/dashboard/perfil/page.tsx
'use client'

import { Loader, Hammer, Wrench, Construction, HardHat } from 'lucide-react'
import { useEffect, useState } from 'react'

const messages = [
  {
    icon: <Loader className="h-10 w-10 text-orange-500 animate-spin" />,
    text: 'Estamos afinando los últimos detalles de tu perfil. Muy pronto estará disponible y te va a encantar.',
  },
  {
    icon: <Hammer className="h-10 w-10 text-orange-500" />,
    text: 'Estamos trabajando duro para traerte un espacio de perfil útil y potente. ¡Espéralo muy pronto!',
  },
  {
    icon: <Wrench className="h-10 w-10 text-orange-500" />,
    text: 'Esta sección está en construcción. Estamos creando algo genial para ti. Gracias por tu paciencia.',
  },
  {
    icon: <Construction className="h-10 w-10 text-orange-500" />,
    text: 'Estamos construyendo un perfil que se adapte a tus necesidades. ¡Muy pronto estará disponible!',
  },
  {
    icon: <HardHat className="h-10 w-10 text-orange-500" />,
    text: 'El perfil aún no está listo, pero nuestro equipo ya está manos a la obra para sorprenderte.',
  },
]

export default function PerfilPage() {
  const [selected, setSelected] = useState<null | (typeof messages)[0]>(null)

  useEffect(() => {
    const index = Math.floor(Math.random() * messages.length)
    setSelected(messages[index])
  }, [])

  if (!selected) return null // O un spinner si prefieres

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-4">
      {selected.icon}
      <p className="text-gray-700 text-lg max-w-md">{selected.text}</p>
    </div>
  )
}
