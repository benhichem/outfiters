import { createClient } from '@/lib/supabase/server'
import { getItems } from '@/actions/clothing'
import BuilderClient from './builder-client'
import type { ClothingItem, Outfit } from '@/lib/types'

export default async function BuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>
}) {
  const { edit } = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [items, { count: outfitCount }] = await Promise.all([
    getItems(user!.id),
    supabase
      .from('outfits')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user!.id),
  ])

  // Build a lookup so prefill outfit items also get resolved image URLs
  const itemsById = new Map(items.map(i => [i.id, i]))

  let prefillOutfit: Outfit | null = null
  if (edit) {
    const { data } = await supabase
      .from('outfits')
      .select('*, outfit_items(*, clothing_item:clothing_items(*))')
      .eq('id', edit)
      .eq('user_id', user!.id)
      .single()

    if (data) {
      prefillOutfit = {
        id: data.id,
        user_id: data.user_id,
        name: data.name,
        created_at: data.created_at,
        items: (data.outfit_items ?? []).map((oi: any) => ({
          id: oi.id,
          outfit_id: oi.outfit_id,
          clothing_item_id: oi.clothing_item_id,
          category: oi.category,
          // Use the resolved item (with signed URL) from the items list
          clothing_item: itemsById.get(oi.clothing_item_id) ?? oi.clothing_item ?? undefined,
        })),
      }
    }
  }

  return (
    <BuilderClient
      items={items}
      prefillOutfit={prefillOutfit}
      userId={user!.id}
      outfitCount={outfitCount ?? 0}
    />
  )
}
