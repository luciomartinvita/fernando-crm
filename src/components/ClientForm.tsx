'use client'

import { useState } from 'react'
import type { Client, Potential, Probability } from '@/types'
import { POTENTIAL_OPTIONS, PROBABILITY_OPTIONS } from '@/types'

interface Props {
  client?: Client | null
  onSubmit: (data: Partial<Client>) => Promise<void>
  loading?: boolean
}

export default function ClientForm({ client, onSubmit, loading }: Props) {
  const [name, setName] = useState(client?.name ?? '')
  const [phone, setPhone] = useState(client?.phone ?? '')
  const [city, setCity] = useState(client?.city ?? '')
  const [businessStatus, setBusinessStatus] = useState(client?.business_status ?? '')
  const [potential, setPotential] = useState<Potential | ''>(client?.potential ?? '')
  const [probability, setProbability] = useState<Probability>(client?.probability ?? 0)
  const [lastContact, setLastContact] = useState(client?.last_contact ?? '')
  const [nextContact, setNextContact] = useState(client?.next_contact ?? '')
  const [nextAction, setNextAction] = useState(client?.next_action ?? '')
  const [referredBy, setReferredBy] = useState(client?.referred_by ?? '')
  const [observations, setObservations] = useState(client?.observations ?? '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit({
      name,
      phone: phone || null,
      city: city || null,
      business_status: businessStatus || null,
      potential: (potential as Potential) || null,
      probability: probability || null,
      last_contact: lastContact || null,
      next_contact: nextContact || null,
      next_action: nextAction || null,
      referred_by: referredBy || null,
      observations: observations || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Nombre *</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Celular</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Ciudad</label>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Estado del negocio</label>
        <input
          value={businessStatus}
          onChange={(e) => setBusinessStatus(e.target.value)}
          placeholder="Ej: En negociación, Cerrado, etc."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Potencial</label>
        <select
          value={potential}
          onChange={(e) => setPotential(e.target.value as Potential)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Seleccionar...</option>
          {POTENTIAL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {potential && (
          <div className="flex items-center gap-2 mt-2">
            <span className={`w-3 h-3 rounded-full ${POTENTIAL_OPTIONS.find(o => o.value === potential)?.color}`} />
            <span className="text-sm text-gray-600">{POTENTIAL_OPTIONS.find(o => o.value === potential)?.label}</span>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Probabilidad: <span className="font-bold">{probability}%</span>
        </label>
        <input
          type="range"
          min={0}
          max={100}
          step={25}
          value={probability}
          onChange={(e) => setProbability(Number(e.target.value) as Probability)}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          {PROBABILITY_OPTIONS.map((p) => (
            <span key={p} className={probability === p ? 'font-bold text-blue-600' : ''}>{p}%</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Último contacto</label>
          <input
            type="date"
            value={lastContact}
            onChange={(e) => setLastContact(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Próximo contacto</label>
          <input
            type="date"
            value={nextContact}
            onChange={(e) => setNextContact(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Próxima acción</label>
        <input
          value={nextAction}
          onChange={(e) => setNextAction(e.target.value)}
          placeholder="Ej: Llamar para seguimiento"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Referenciado por</label>
        <input
          value={referredBy}
          onChange={(e) => setReferredBy(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Observaciones</label>
        <textarea
          rows={4}
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 text-white py-3 font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
      >
        {loading ? 'Guardando...' : client ? 'Guardar cambios' : 'Crear cliente'}
      </button>
    </form>
  )
}
