export type Potential = 'bajo' | 'medio' | 'alto' | 'muy alto'

export type Probability = 0 | 25 | 50 | 75 | 100

export interface Client {
  id: string
  name: string
  phone: string | null
  city: string | null
  business_status: string | null
  potential: Potential | null
  probability: Probability | null
  last_contact: string | null
  next_contact: string | null
  next_action: string | null
  referred_by: string | null
  observations: string | null
  created_at: string
  updated_at: string
}

export interface ClientFile {
  id: string
  client_id: string
  file_name: string
  file_size: number | null
  file_type: string | null
  file_url: string
  uploaded_at: string
}

export const POTENTIAL_OPTIONS: { value: Potential; label: string; color: string }[] = [
  { value: 'bajo', label: 'Bajo', color: 'bg-blue-500' },
  { value: 'medio', label: 'Medio', color: 'bg-yellow-500' },
  { value: 'alto', label: 'Alto', color: 'bg-orange-500' },
  { value: 'muy alto', label: 'Muy Alto', color: 'bg-red-500' },
]

export const PROBABILITY_OPTIONS: Probability[] = [0, 25, 50, 75, 100]
