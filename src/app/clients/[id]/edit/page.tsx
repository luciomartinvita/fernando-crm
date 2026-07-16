'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import ClientForm from '@/components/ClientForm'
import Link from 'next/link'
import type { Client } from '@/types'

export default function EditClient() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [client, setClient] = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('clients')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        if (error || !data) router.push('/')
        else setClient(data)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async (data: Partial<Client>) => {
    const { error } = await supabase.from('clients').update(data).eq('id', id)
    if (error) {
      console.error(error)
      alert('Error al guardar')
      return
    }
    router.push(`/clients/${id}`)
    router.refresh()
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Cargando...</div>
  if (!client) return null

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/clients/${id}`} className="text-gray-500 hover:text-gray-700">
          ← Volver
        </Link>
        <h1 className="text-xl font-bold truncate">Editar: {client.name}</h1>
      </div>
      <ClientForm client={client} onSubmit={handleSubmit} />
    </div>
  )
}
