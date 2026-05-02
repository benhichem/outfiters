'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { ClothingItem } from '@/lib/types'

const SIGNED_URL_TTL = 3600 // 1 hour

export async function getItems(userId: string): Promise<ClothingItem[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('clothing_items')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  const items = (data ?? []) as ClothingItem[]

  // Separate storage paths from external URLs (Unsplash etc.)
  const storagePaths = items
    .map(i => i.image_url)
    .filter(url => !url.startsWith('http'))

  if (storagePaths.length === 0) return items

  const { data: signed } = await supabase.storage
    .from('clothing-images')
    .createSignedUrls(storagePaths, SIGNED_URL_TTL)

  const signedMap = new Map(signed?.map(s => [s.path, s.signedUrl]) ?? [])

  return items.map(item =>
    item.image_url.startsWith('http')
      ? item
      : { ...item, image_url: signedMap.get(item.image_url) ?? item.image_url }
  )
}

export async function addItem(formData: FormData): Promise<{ error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { count } = await supabase
    .from('clothing_items')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id)
  if ((count ?? 0) >= 20) return { error: 'Wardrobe is full (20 items max)' }

  const file = formData.get('image') as File | null
  if (!file || file.size === 0) return { error: 'Image is required' }

  const allowed = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowed.includes(file.type)) return { error: 'Only JPEG, PNG, or WEBP images are allowed' }
  if (file.size > 5 * 1024 * 1024) return { error: 'Image must be under 5MB' }

  const ext = file.name.split('.').pop() ?? 'jpg'
  const path = `${user.id}/${crypto.randomUUID()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('clothing-images')
    .upload(path, file)
  if (uploadError) return { error: uploadError.message }

  const { error: insertError } = await supabase.from('clothing_items').insert({
    user_id: user.id,
    name: formData.get('name') as string,
    description: (formData.get('description') as string) || null,
    category: formData.get('category') as string,
    color: formData.get('color') as string,
    image_url: path, // store storage path; signed URL generated at read time
  })
  if (insertError) return { error: insertError.message }

  revalidatePath('/wardrobe')
  return {}
}

export async function deleteItem(id: string): Promise<void> {
  const supabase = await createClient()

  const { data: item } = await supabase
    .from('clothing_items')
    .select('image_url')
    .eq('id', id)
    .single()

  if (item?.image_url && !item.image_url.startsWith('http')) {
    await supabase.storage.from('clothing-images').remove([item.image_url])
  }

  await supabase.from('clothing_items').delete().eq('id', id)
  revalidatePath('/wardrobe')
}
