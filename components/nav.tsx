'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

const LINKS = [
  { href: '/wardrobe', label: 'Wardrobe',       page: 'wardrobe' },
  { href: '/builder',  label: 'Outfit Builder',  page: 'builder' },
  { href: '/outfits',  label: 'My Outfits',      page: 'outfits' },
] as const

interface NavProps {
  email?: string
}

export function Nav({ email }: NavProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [initials, setInitials] = useState('?')

  useEffect(() => {
    if (email) {
      setInitials(email.slice(0, 2).toUpperCase())
    } else {
      supabase.auth.getUser().then(({ data }) => {
        const e = data.user?.email ?? ''
        setInitials(e.slice(0, 2).toUpperCase())
      })
    }
  }, [email])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <nav className="of-nav">
      <div className="of-row of-gap-6">
        <Link href="/wardrobe" className="of-nav__brand of-serif" style={{ textDecoration: 'none', color: 'inherit' }}>
          outfiters
        </Link>
      </div>

      <div className="of-nav__links">
        {LINKS.map((l) => {
          const active = pathname.startsWith(l.href)
          return (
            <Link
              key={l.page}
              href={l.href}
              className={`of-nav__link${active ? ' of-nav__link--active' : ''}`}
              style={{ textDecoration: 'none' }}
            >
              {l.label}
            </Link>
          )
        })}
      </div>

      <div className="of-row of-gap-3">
        <button className="of-btn of-btn--text of-btn--sm" onClick={handleSignOut}>
          Sign out
        </button>
        <div className="of-nav__user">{initials}</div>
      </div>
    </nav>
  )
}
