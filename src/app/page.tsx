'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Client } from '@/types'
import ClientCard from '@/components/ClientCard'
import Link from 'next/link'

export default function Dashboard() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [potentialFilter, setPotentialFilter] = useState<string>('')

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    const { data } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setClients(data)
    setLoading(false)
  }

  const deleteClient = async (id: string) => {
    if (!confirm('¿Eliminar este cliente?')) return
    await supabase.from('clients').delete().eq('id', id)
    setClients((prev) => prev.filter((c) => c.id !== id))
  }

  const filtered = clients.filter((c) => {
    const q = search.toLowerCase()
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.city?.toLowerCase().includes(q) ||
      c.phone?.includes(q)
    const matchesPotential = !potentialFilter || c.potential === potentialFilter
    return matchesSearch && matchesPotential
  })

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">CRM Personal</h1>
        <Link
          href="/clients/new"
          className="rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Nuevo
        </Link>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="search"
          placeholder="Buscar por nombre, ciudad o teléfono..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={potentialFilter}
          onChange={(e) => setPotentialFilter(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todos</option>
          <option value="bajo">Bajo</option>
          <option value="medio">Medio</option>
          <option value="alto">Alto</option>
          <option value="muy alto">Muy Alto</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-8">Cargando...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">
            {search ? 'Sin resultados' : 'No hay clientes todavía'}
          </p>
          <Link
            href="/clients/new"
            className="text-blue-600 font-medium hover:underline"
          >
            Crear primer cliente
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-gray-500">{filtered.length} cliente{filtered.length !== 1 ? 's' : ''}</p>
          {filtered.map((client) => (
            <ClientCard key={client.id} client={client} onDelete={deleteClient} />
          ))}
        </div>
      )}
    </div>
  )
}
