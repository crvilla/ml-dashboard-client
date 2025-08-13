'use client'

import { ChatBubbleLeftEllipsisIcon } from '@heroicons/react/24/outline'
import { Disclosure } from '@headlessui/react' // Asegúrate de instalar @headlessui/react
import { ChevronUpIcon } from '@heroicons/react/24/solid'
import { SALES_CHAT_STATUS_MAP, SALES_CHAT_STATUS_COLORS } from '@/app/dashboard/business/leads/[business_id]/constants'
import { Lead as LeadInfo } from '../../../../types'

export default function LeadInfoPanel({ lead }: { lead: LeadInfo }) {
  const tradeInVehicle = lead.tradeInVehicle
  return (
    <aside className={`w-full bg-white rounded shadow p-6 flex flex-col gap-6 h-full overflow-y-auto`}>

      <h2 className="text-orange-600 text-center text-2xl font-bold mb-6">Información del Lead</h2>

      <form className="space-y-4">
        {/* Nombre y Nombre completo */}
        <div>
          <label className="block text-gray-600 mb-1" htmlFor="name">Nombre</label>
          <input
            id="name"
            type="text"
            readOnly
            value={lead.name || ''}
            className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100 cursor-not-allowed text-gray-900"
          />
        </div>

        <div>
          <label className="block text-gray-600 mb-1" htmlFor="fullName">Nombre Completo</label>
          <input
            id="fullName"
            type="text"
            readOnly
            value={lead.fullName || ''}
            className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100 cursor-not-allowed text-gray-900"
          />
        </div>

        {/* Otros campos */}
        {[
          { id: 'documentNumber', label: 'Documento', value: lead.documentNumber },
          { id: 'email', label: 'Email', value: lead.email, type: 'email' },
          { id: 'phone', label: 'Teléfono', value: lead.phone },
          { id: 'leadType', label: 'Tipo de Lead', value: lead.leadType },
        ].map(({ id, label, value, type = 'text' }) => (
          <div key={id}>
            <label className="block text-gray-600 mb-1" htmlFor={id}>{label}</label>
            <input
              id={id}
              type={type}
              readOnly
              value={value || ''}
              className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100 cursor-not-allowed text-gray-900"
            />
          </div>
        ))}

        {/* Estado del chat con colores de fondo y texto según tu mapa */}
        <div>
          <label className="block text-gray-600 mb-1" htmlFor="salesChatStatus">Estado del Chat</label>
          <input
            id="salesChatStatus"
            type="text"
            readOnly
            value={SALES_CHAT_STATUS_MAP[lead.salesChatStatus] || lead.salesChatStatus}
            className={`w-full rounded px-3 py-2 cursor-not-allowed ${
              SALES_CHAT_STATUS_COLORS[lead.salesChatStatus] || 'bg-gray-100 text-gray-800 border border-gray-300'
            }`}
          />
        </div>

        {/* Booleanos */}
        <fieldset className="mt-4 border-t pt-4">
          <legend className="font-semibold text-gray-700 mb-2">Detalles adicionales</legend>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            {[
              { label: 'Requiere Financiamiento', checked: lead.requiresFinancing },
              { label: 'Dispuesto a Calificar', checked: lead.willingToQualify },
              { label: 'Tiene Vehículo para Trade-In', checked: lead.hasTradeInVehicle },
              { label: 'Llamar a Cliente', checked: lead.calledClient },
            ].map(({ label, checked }) => (
              <label
                key={label}
                className={`flex items-center gap-2 px-3 py-1 rounded cursor-not-allowed
                  ${checked ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled
                  className={`cursor-not-allowed rounded border-gray-300
                    ${checked ? 'bg-orange-500 border-orange-600 checked:bg-orange-500' : 'bg-white'}`}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Acordeón Vehículo para Trade-In */}
          {tradeInVehicle && (
          <Disclosure>
            {({ open }) => (
              <div>
                <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-sm font-medium text-left text-orange-700 bg-orange-100 rounded hover:bg-orange-200 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-75">
                  <span>Vehículo para Trade-In</span>
                  <ChevronUpIcon
                    className={`${
                      open ? 'transform rotate-180' : ''
                    } w-5 h-5 text-orange-500`}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-gray-700 space-y-1 border border-t-0 border-orange-200 rounded-b">
                  <p><strong>Nombre:</strong> {tradeInVehicle.name || '-'}</p>
                  <p><strong>Marca:</strong> {tradeInVehicle.brand || '-'}</p>
                  <p><strong>Modelo:</strong> {tradeInVehicle.model || '-'}</p>
                  <p><strong>Chasis:</strong> {tradeInVehicle.chassis || '-'}</p>
                  <p><strong>Año:</strong> {tradeInVehicle.year || '-'}</p>
                </Disclosure.Panel>
              </div>
            )}
          </Disclosure>
        )}
      </form>

      {/* Botón/Info bot */}
      <div className="mt-auto flex items-center gap-4 bg-orange-100 rounded p-4">
        <ChatBubbleLeftEllipsisIcon className="w-10 h-10 text-orange-600" />
        <p className="text-orange-800 text-sm">
          Aquí puedes revisar la información detallada del lead y su conversación con el chat. Si hay una conversación activa, podrás recargar para ver los mensajes que va dando la AI en tiempo real. Esta funcionalidad se ajustará pronto.
        </p>
      </div>
    </aside>
  )
}
