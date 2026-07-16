'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { ClientFile } from '@/types'

interface Props {
  clientId: string
  onUploaded: (file: ClientFile) => void
}

export default function FileUpload({ clientId, onUploaded }: Props) {
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const fileExt = file.name.split('.').pop()
      const filePath = `${clientId}/${Date.now()}.${fileExt}`

      const { data: storageData, error: storageError } = await supabase.storage
        .from('client_files')
        .upload(filePath, file)

      if (storageError) throw storageError

      const { data: urlData } = supabase.storage
        .from('client_files')
        .getPublicUrl(filePath)

      const { data, error } = await supabase
        .from('client_files')
        .insert({
          client_id: clientId,
          file_name: file.name,
          file_size: file.size,
          file_type: file.type,
          file_url: urlData.publicUrl,
        })
        .select()
        .single()

      if (error) throw error
      onUploaded(data)
    } catch (err) {
      console.error('Error uploading file:', err)
      alert('Error al subir el archivo')
    } finally {
      setUploading(false)
    }
  }

  return (
    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer hover:bg-gray-50 transition-colors">
      <span>{uploading ? 'Subiendo...' : 'Adjuntar archivo'}</span>
      <input
        type="file"
        className="hidden"
        onChange={handleUpload}
        disabled={uploading}
      />
    </label>
  )
}
