import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getItems } from '@/actions/clothing'
import { WardrobeClient } from '@/components/wardrobe/wardrobe-client'

export default async function WardrobePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const items = await getItems(user.id)
  return <WardrobeClient items={items} />
}
