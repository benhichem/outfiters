'use client'

import { Icons } from '@/components/icons'

interface NewOutfitTileProps {
  remaining: number
  onClick: () => void
}

export function NewOutfitTile({ remaining, onClick }: NewOutfitTileProps) {
  return (
    <button
      onClick={onClick}
      style={{
        border: '1px dashed var(--hairline-strong)',
        borderRadius: 'var(--r-md)',
        background: 'transparent',
        cursor: 'pointer',
        minHeight: 240,
        width: '100%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 10,
        color: 'var(--muted)',
        transition: 'all 0.15s',
      }}
      onMouseEnter={e => {
        const t = e.currentTarget
        t.style.borderColor = 'var(--accent)'
        t.style.color = 'var(--accent)'
        t.style.background = 'var(--accent-soft)'
      }}
      onMouseLeave={e => {
        const t = e.currentTarget
        t.style.borderColor = 'var(--hairline-strong)'
        t.style.color = 'var(--muted)'
        t.style.background = 'transparent'
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 999,
        border: '1px solid currentColor',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icons.Plus size={16} />
      </div>
      <div style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
        Compose new outfit
      </div>
      <div className="of-hint">{remaining} slot{remaining !== 1 ? 's' : ''} left</div>
    </button>
  )
}
