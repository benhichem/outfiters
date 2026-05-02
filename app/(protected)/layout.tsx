import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Nav } from '@/components/nav'

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh' }}>
      <Nav email={user.email} />
      <main style={{ flex: 1, overflow: 'hidden' }}>{children}</main>
    </div>
  )
}
