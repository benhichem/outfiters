'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Icons } from '@/components/icons'

export const dynamic = 'force-dynamic'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const valid = name.length > 0 && email.includes('@') && password.length >= 6

  const handleSubmit = async () => {
    if (!valid) return
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name } },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/wardrobe')
      router.refresh()
    }
  }

  return (
    <div style={{ display: 'flex', height: '100dvh' }}>
      {/* Left — editorial brand panel */}
      <div style={{
        flex: '1 1 50%',
        background: 'var(--paper)',
        borderRight: '1px solid var(--hairline)',
        padding: '56px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="of-row of-gap-3">
          <div style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent)' }} />
          <div className="of-serif" style={{ fontSize: 20 }}>outfiters</div>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 20 }}>
            Est. MMXXVI &nbsp;·&nbsp; The personal wardrobe
          </div>
          <h1 className="of-serif" style={{ fontSize: 72, lineHeight: 0.98, margin: 0, letterSpacing: '-0.02em' }}>
            Dress from<br />
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>what you own.</em>
          </h1>
          <p style={{ marginTop: 24, fontSize: 15, lineHeight: 1.55, color: 'var(--ink-soft)', maxWidth: 380 }}>
            A quiet little wardrobe, archived and kept. Upload your pieces, compose outfits, and remember what you were going to wear tomorrow.
          </p>
        </div>

        <div className="of-row" style={{ gap: 40, borderTop: '1px solid var(--hairline)', paddingTop: 20 }}>
          {[['20', 'items'], ['3', 'outfits'], ['5', 'categories']].map(([k, v]) => (
            <div key={v}>
              <div className="of-serif" style={{ fontSize: 28, lineHeight: 1, letterSpacing: '-0.02em' }}>{k}</div>
              <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Decorative swatches */}
        <div style={{ position: 'absolute', right: -40, top: '38%', display: 'flex', flexDirection: 'column', gap: 8, opacity: 0.85 }}>
          {['#B96A4A', '#CDB89A', '#7B7A5A', '#3E4A3B', '#E4DCCC'].map((c, i) => (
            <div key={i} style={{
              width: 120, height: 90,
              background: c,
              borderRadius: 6,
              transform: `translateX(${i * -4}px) rotate(${(i - 2) * 1.2}deg)`,
              boxShadow: '0 1px 2px rgba(26,25,23,.05)',
              border: '1px solid rgba(0,0,0,0.04)',
            }} />
          ))}
        </div>
      </div>

      {/* Right — auth form */}
      <div style={{
        flex: '1 1 50%',
        padding: '56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'var(--bg)',
      }}>
        <div style={{ maxWidth: 380, width: '100%', margin: '0 auto' }}>
          <h2 className="of-serif" style={{ fontSize: 32, margin: '0 0 6px', letterSpacing: '-0.015em' }}>
            Begin your archive.
          </h2>
          <p style={{ fontSize: 13, color: 'var(--muted)', margin: '0 0 28px' }}>
            A few details to start curating.
          </p>

          <div className="of-col of-gap-4">
            <div>
              <label className="of-label">Your name</label>
              <input
                className="of-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="of-label">Email</label>
              <input
                className="of-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
              />
            </div>
            <div>
              <label className="of-label">Password</label>
              <input
                className="of-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
            </div>

            {error && (
              <p style={{ fontSize: 12, color: 'var(--danger)', margin: 0 }}>{error}</p>
            )}

            <button
              className="of-btn of-btn--primary of-btn--lg"
              disabled={!valid || loading}
              onClick={handleSubmit}
              style={{ marginTop: 8, width: '100%' }}
            >
              {loading ? 'Creating account…' : 'Create account'}
              {!loading && <Icons.Arrow size={13} />}
            </button>
          </div>

          <p style={{ fontSize: 11, color: 'var(--muted-2)', textAlign: 'center', marginTop: 40, letterSpacing: '0.04em' }}>
            Already have an archive?{' '}
            <Link href="/login" style={{ color: 'var(--ink)', textDecoration: 'underline' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
