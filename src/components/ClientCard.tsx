import type { Client } from '@/types'
import { POTENTIAL_OPTIONS } from '@/types'
import Link from 'next/link'

interface Props {
  client: Client
  onDelete: (id: string) => void
}

export default function ClientCard({ client, onDelete }: Props) {
  const potentialMeta = POTENTIAL_OPTIONS.find((o) => o.value === client.potential)

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <Link href={`/clients/${client.id}`} className="hover:underline">
            <h3 className="font-semibold text-base truncate">{client.name}</h3>
          </Link>
          {client.city && (
            <p className="text-sm text-gray-500 truncate">{client.city}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          {potentialMeta && (
            <span className={`w-3 h-3 rounded-full ${potentialMeta.color}`} title={potentialMeta.label} />
          )}
          {client.probability != null && (
            <span className="text-xs font-medium text-gray-600">{client.probability}%</span>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
        {client.phone && <span>📱 {client.phone}</span>}
        {client.business_status && <span>📋 {client.business_status}</span>}
        {client.next_contact && <span>📅 Próximo: {client.next_contact}</span>}
      </div>

      <div className="mt-3 flex gap-2">
        <Link
          href={`/clients/${client.id}/edit`}
          className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          Editar
        </Link>
        <button
          onClick={() => onDelete(client.id)}
          className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}
