import { useState } from 'react'
import LeadRow from './LeadRow'
import { Appointment, Lead, Sort } from '../types'
import TradeInModal from './TradeInModal'
import AppointmentModal from './AppointmentModal'


export default function LeadsTable({ leads, sort, onSortChange }: {
  leads: Lead[]
  sort: Sort
  onSortChange: (field: string) => void
}) {
  const [modalOpen, setModalOpen] = useState(false)
  const [tradeInData, setTradeInData] = useState<Lead['tradeInVehicle'] | null>(null)
  const [isLoadingModal, setIsLoadingModal] = useState(false)

  const [agendaOpen, setAgendaOpen] = useState(false)
  const [agendaLoading, setAgendaLoading] = useState(false)
  const [appointments, setAppointments] = useState<Appointment[] | null>(null)


  const isSorted = (field: string) => sort.field === field

  const openTradeInModal = async (leadId: number) => {
    setModalOpen(true)
    setIsLoadingModal(true)
    try {
      const res = await fetch(`/api/tradeInVehicle?leadId=${leadId}`, {
        headers: { 'x-business-token': 'e3af0ee21c67545e2736218ff3caef105c415b65ff6a81d4' }
      })
      const data = await res.json()
      setTradeInData(data.tradeInVehicle || null)
    } catch (err) {
      console.error('Error loading trade-in data:', err)
      alert('No se pudo cargar la información del vehículo')
    } finally {
      setIsLoadingModal(false)
    }
  }

const openAgendaModal = async (leadId: number) => {
  setAgendaOpen(true)
  setAgendaLoading(true)

  try {
    const res = await fetch(`/api/appointment?leadId=${leadId}`, {
      headers: {
        'x-business-token': 'e3af0ee21c67545e2736218ff3caef105c415b65ff6a81d4',
      },
    })

    if (!res.ok) {
      const errorBody = await res.text()
      console.error('API responded with error:', res.status, errorBody)
      throw new Error('API responded with error')
    }

    const data = await res.json()
    const raw = data.appointment

    if (!raw?.date) {
      throw new Error('La cita no contiene una fecha válida')
    }

    // Dividir fecha y hora correctamente (soporta espacios o 'T')
    const partes = raw.date.includes('T')
      ? raw.date.split('T')
      : raw.date.split(' ')

    const fecha = partes[0]
    const hora = partes[1] || '00:00:00'

    const [year, month, day] = fecha.split('-')
    const horaBonita = hora.slice(0, 5) // "10:00"

    // Formato manual en español
    const fechaFormateada = `${day} de ${getNombreMes(month)} de ${year}`

    const mapped = [{
      date: fechaFormateada,
      time: `${horaBonita} a. m.`, // Opcional: puedes ajustar a "p. m." si la hora > 12
      advisor: raw.notes || 'No asignado',
    }]

    setAppointments(mapped)
  } catch (err) {
    console.error('Error loading appointments:', err)
    alert('No se pudo cargar la agenda del cliente')
  } finally {
    setAgendaLoading(false)
  }
}

  // Función auxiliar para poner el mes en español
  function getNombreMes(mes: string) {
    const meses = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ]
    return meses[parseInt(mes, 10) - 1]
  }

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-[1100px] text-sm text-gray-700 bg-white">
          <thead className="bg-white shadow-sm sticky top-0 z-10">
            <tr>
              <th className="w-8 px-2 py-3 text-left"></th>
              {[
                { label: 'Fecha', field: 'createdAt' },
                { label: 'Nombre', field: 'name' },
                { label: 'Precio', field: 'productInterestSummary' },
                { label: 'Tipo', field: 'leadType' },
                { label: 'Parte de pago', field: 'hasTradeInVehicle' },
                { label: 'Financiacion', field: 'requiresFinancing' },
                { label: 'Estado', field: 'salesChatStatus' },
              ].map(({ label, field }) => (
                <th
                  key={field}
                  className={`px-4 py-3 text-left select-none cursor-pointer transition-colors group ${
                    isSorted(field) ? 'text-orange-600' : 'hover:text-orange-500'
                  }`}
                  onClick={() => onSortChange(field)}
                >
                  <span className="inline-flex items-center gap-1">
                    {label}
                    <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {isSorted(field) ? (sort.order === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 text-left">Producto</th>
              <th className="px-4 py-3 text-left">Teléfono</th>
              <th className="px-4 py-3 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <LeadRow
                key={lead.id}
                lead={lead}
                onOpenTradeIn={() => openTradeInModal(lead.id)}
                onOpenAgenda={() => openAgendaModal(lead.id)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <TradeInModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        tradeIn={tradeInData}
        isLoading={isLoadingModal}
      />

      <AppointmentModal
        isOpen={agendaOpen}
        onClose={() => setAgendaOpen(false)}
        appointments={appointments}
        isLoading={agendaLoading}
      />
    </>
  )
}
