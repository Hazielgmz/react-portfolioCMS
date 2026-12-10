import { supabase } from './supabase'

export const PROFILE_BUCKET = (import.meta.env.VITE_PROFILE_BUCKET as string | undefined) ?? 'profile photo'

export async function uploadImage(bucket: string, file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    contentType: file.type,
  })
  if (error) throw new Error(error.message)
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
}

/** Borra un archivo a partir de su URL pública; ignora URLs que no son de este bucket. */
export async function removeByUrl(bucket: string, url: string | null) {
  if (!url) return
  const marker = `/object/public/${bucket}/`
  const i = decodeURIComponent(url).indexOf(marker)
  if (i === -1) return
  const path = decodeURIComponent(url).slice(i + marker.length).split('?')[0]
  await supabase.storage.from(bucket).remove([path])
}
