'use client'

import { useEffect, useState } from 'react'
import { Card, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'

type Business = {
  id: number
  name: string
  token: string
}

export default function BusinessPage() {
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const token = Cookies.get('authToken')
        if (!token) {
          console.error('Token no encontrado en cookies')
          return
        }

        const res = await fetch('/api/users/business', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json()
        if (res.ok) {
          setBusinesses(data.businesses)
        } else {
          console.error('Error al obtener negocios', data.error)
        }
      } catch (err) {
        console.error('Error al llamar la API de negocios', err)
      } finally {
        setLoading(false)
      }
    }

    fetchBusinesses()
  }, [])

  if (loading) return <p className="p-6 text-orange-600">Cargando negocios...</p>

  return (
    <main className="p-6 bg-white min-h-screen">
      <h1 className="text-3xl font-bold text-orange-600 mb-6">Tus negocios</h1>

      {businesses.length === 0 ? (
        <p className="text-gray-500">No tienes negocios asociados.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((business) => (
            <Card
              key={business.id}
              className="rounded-2xl border border-orange-200 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <CardTitle className="text-xl font-semibold text-orange-500 mb-4">
                  {business.name}
                </CardTitle>
                <Button
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                  onClick={() =>
                    router.push(`/dashboard/business/leads/${business.id}`)
                  }
                >
                  Ver Leads
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
