'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Client, ClientFile } from '@/types'
import { POTENTIAL_OPTIONS } from '@/types'
import FileUpload from '@/components/FileUpload'
import Link from 'next/link'

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [client, setClient] = useState<Client | null>(null)
  const [files, setFiles] = useState<ClientFile[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadClient()
    loadFiles()
  }, [id])

  const loadClient = async () => {
    const { data } = await supabase.from('clients').select('*').eq('id', id).single()
    if (data) setClient(data)
    else router.push('/')
    setLoading(false)
  }

  const loadFiles = async () => {
    const { data } = await supabase
      .from('client_files')
      .select('*')
      .eq('client_id', id)
      .order('uploaded_at', { ascending: false })
    if (data) setFiles(data)
  }

  const deleteFile = async (fileId: string) => {
    if (!confirm('¿Eliminar este archivo?')) return
    await supabase.from('client_files').delete().eq('id', fileId)
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const deleteClient = async () => {
    if (!confirm('¿Eliminar este cliente? Se borrarán todos sus archivos.')) return
    await supabase.from('clients').delete().eq('id', id)
    router.push('/')
    router.refresh()
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Cargando...</div>
  if (!client) return null

  const potentialMeta = POTENTIAL_OPTIONS.find((o) => o.value === client.potential)

  const Field = ({ label, value }: { label: string; value: string | null | undefined }) =>
    value ? (
      <div>
        <span className="text-xs text-gray-500">{label}</span>
        <p className="text-sm">{value}</p>
      </div>
    ) : null

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/" className="text-gray-500 hover:text-gray-700">
          ← Volver
        </Link>
        <h1 className="text-xl font-bold truncate flex-1">{client.name}</h1>
        <Link
          href={`/clients/${id}/edit`}
          className="text-sm px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          Editar
        </Link>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
        <Field label="Celular" value={client.phone} />
        <Field label="Ciudad" value={client.city} />
        <Field label="Estado del negocio" value={client.business_status} />
        {potentialMeta && (
          <div>
            <span className="text-xs text-gray-500">Potencial</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`w-3 h-3 rounded-full ${potentialMeta.color}`} />
              <span className="text-sm">{potentialMeta.label}</span>
            </div>
          </div>
        )}
        {client.probability != null && (
          <div>
            <span className="text-xs text-gray-500">Probabilidad</span>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="flex-1 h-2 rounded-full bg-gray-200">
                <div
                  className="h-2 rounded-full bg-blue-600 transition-all"
                  style={{ width: `${client.probability}%` }}
                />
              </div>
              <span className="text-sm font-medium">{client.probability}%</span>
            </div>
          </div>
        )}
        <Field label="Último contacto" value={client.last_contact} />
        <Field label="Próximo contacto" value={client.next_contact} />
        <Field label="Próxima acción" value={client.next_action} />
        <Field label="Referenciado por" value={client.referred_by} />
        <Field label="Observaciones" value={client.observations} />
      </div>

      <div className="mt-6">
        <h2 className="font-semibold mb-3">Archivos adjuntos</h2>
        <div className="mb-3">
          <FileUpload clientId={id} onUploaded={(file) => setFiles((prev) => [file, ...prev])} />
        </div>
        {files.length === 0 ? (
          <p className="text-sm text-gray-500">Sin archivos</p>
        ) : (
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{file.file_name}</p>
                  <p className="text-xs text-gray-500">
                    {file.file_size ? `${(file.file_size / 1024).toFixed(0)} KB` : ''}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0 ml-2">
                  <a
                    href={file.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    Abrir
                  </a>
                  <button
                    onClick={() => deleteFile(file.id)}
                    className="text-xs px-2.5 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  >
                    X
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={deleteClient}
          className="text-sm text-red-600 hover:text-red-700"
        >
          Eliminar este cliente
        </button>
      </div>
    </div>
  )
}
