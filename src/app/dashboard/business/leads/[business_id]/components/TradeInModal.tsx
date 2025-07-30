import { Dialog } from '@headlessui/react'

type Props = {
  isOpen: boolean
  onClose: () => void
  tradeIn: {
    name: string | null
    brand: string | null
    model: string | null
    chassis: string | null
    year?: string | null
  } | null
  isLoading?: boolean
}

export default function TradeInModal({ isOpen, onClose, tradeIn, isLoading }: Props) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />
      <div className="bg-white rounded-lg p-6 z-10 w-full max-w-lg shadow-lg">
        <Dialog.Title className="text-xl font-bold mb-4 text-orange-600">Parte de pago</Dialog.Title>

        {isLoading ? (
          <div className="text-center py-6 text-sm text-gray-500">Cargando información...</div>
        ) : tradeIn ? (
          <div className="space-y-2 text-sm text-gray-700">
            <p><strong>Nombre:</strong> {tradeIn.name}</p>
            <p><strong>Marca:</strong> {tradeIn.brand}</p>
            <p><strong>Modelo:</strong> {tradeIn.model}</p>
            <p><strong>Chasis:</strong> {tradeIn.chassis}</p>
            <p><strong>Año:</strong> {tradeIn.year || '-'}</p>
          </div>
        ) : (
          <div className="text-sm text-gray-500">No hay información disponible.</div>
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

