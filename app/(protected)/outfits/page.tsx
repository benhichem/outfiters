import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getOutfits } from '@/actions/outfits'
import { OutfitsClient } from '@/components/outfits/outfits-client'

export default async function OutfitsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const outfits = await getOutfits(user.id)

  return <OutfitsClient outfits={outfits} />
}
