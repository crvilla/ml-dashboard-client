import { Dialog } from '@headlessui/react'

type Appointment = {
  date: string
  time: string
  advisor: string
}

type Props = {
  isOpen: boolean
  onClose: () => void
  appointments: Appointment[] | null
  isLoading: boolean
}

export default function AppointmentModal({ isOpen, onClose, appointments, isLoading }: Props) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />
      <div className="bg-white rounded-lg p-6 z-10 w-full max-w-lg shadow-lg">
        <Dialog.Title className="text-xl font-bold mb-4 text-orange-600">Agenda del cliente</Dialog.Title>

        {isLoading ? (
          <p className="text-sm text-gray-600">Cargando agenda...</p>
        ) : !appointments || appointments.length === 0 ? (
          <p className="text-sm text-gray-600">Este lead no tiene citas agendadas.</p>
        ) : (
          <ul className="space-y-2 text-sm text-gray-700">
            {appointments.map((a, idx) => (
              <li key={idx} className="border rounded p-3 bg-gray-50">
                <p><strong>Fecha:</strong> {a.date}</p>
                <p><strong>Hora:</strong> {a.time}</p>
                <p><strong>Asesor:</strong> {a.advisor}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded text-sm"
          >
            Cerrar
          </button>
        </div>
      </div>
    </Dialog>
  )
}
