import { supabase } from '../../lib/supabase'

export interface About {
  id?: number
  name: string
  bio: string | null
  profile_image: string | null
}

export async function getAbout() {
  const { data, error } = await supabase.from('about_me').select('*').order('id').limit(1).maybeSingle()
  if (error) throw new Error(error.message)
  return data as About | null
}

export async function saveAbout(about: About) {
  const payload = { ...about, updated_at: new Date().toISOString() }
  const q = about.id
    ? supabase.from('about_me').update(payload).eq('id', about.id)
    : supabase.from('about_me').insert(payload)
  const { data, error } = await q.select().single()
  if (error) throw new Error(error.message)
  return data as About
}
