'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Category, Outfit } from '@/lib/types'

export async function getOutfits(userId: string): Promise<Outfit[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('outfits')
    .select('*, outfit_items(*, clothing_item:clothing_items(*))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return (data ?? []).map((o: any) => ({
    ...o,
    items: o.outfit_items ?? [],
  })) as Outfit[]
}

interface SaveOutfitInput {
  name: string
  slots: Partial<Record<Category, string>>
  userId: string
}

export async function saveOutfit({ name, slots, userId }: SaveOutfitInput): Promise<{ error?: string }> {
  const supabase = await createClient()

  const { count } = await supabase
    .from('outfits')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)

  if ((count ?? 0) >= 3) return { error: 'You can only save up to 3 outfits.' }

  const filled = Object.entries(slots).filter(([, v]) => v)
  if (filled.length < 2) return { error: 'Fill at least 2 slots to save an outfit.' }

  const { data: outfit, error: insertErr } = await supabase
    .from('outfits')
    .insert({ name, user_id: userId })
    .select('id')
    .single()

  if (insertErr || !outfit) return { error: 'Failed to save outfit.' }

  await supabase.from('outfit_items').insert(
    filled.map(([category, clothing_item_id]) => ({
      outfit_id: outfit.id,
      clothing_item_id,
      category,
    }))
  )

  revalidatePath('/outfits')
  return {}
}

interface UpdateOutfitInput {
  id: string
  name: string
  slots: Partial<Record<Category, string>>
}

export async function updateOutfit({ id, name, slots }: UpdateOutfitInput): Promise<{ error?: string }> {
  const supabase = await createClient()

  const filled = Object.entries(slots).filter(([, v]) => v)
  if (filled.length < 2) return { error: 'Fill at least 2 slots to save an outfit.' }

  await supabase.from('outfit_items').delete().eq('outfit_id', id)

  await supabase.from('outfit_items').insert(
    filled.map(([category, clothing_item_id]) => ({
      outfit_id: id,
      clothing_item_id,
      category,
    }))
  )

  await supabase.from('outfits').update({ name }).eq('id', id)

  revalidatePath('/outfits')
  return {}
}

export async function deleteOutfit(id: string): Promise<void> {
  const supabase = await createClient()
  await supabase.from('outfits').delete().eq('id', id)
  revalidatePath('/outfits')
}
