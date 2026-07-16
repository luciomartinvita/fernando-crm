'use client'

import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import ClientForm from '@/components/ClientForm'
import Link from 'next/link'
import type { Client } from '@/types'

export default function NewClient() {
  const router = useRouter()

  const handleSubmit = async (data: Partial<Client>) => {
    const { error } = await supabase.from('clients').insert(data)
    if (error) {
      console.error(error)
      alert('Error al crear cliente')
      return
    }
    router.push('/')
    router.refresh()
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/" className="text-gray-500 hover:text-gray-700">
          ← Volver
        </Link>
        <h1 className="text-xl font-bold">Nuevo cliente</h1>
      </div>
      <ClientForm onSubmit={handleSubmit} />
    </div>
  )
}
