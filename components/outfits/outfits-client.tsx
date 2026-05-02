'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icons } from '@/components/icons'
import { OutfitCard } from './outfit-card'
import { NewOutfitTile } from './new-outfit-tile'
import { OutfitDetailModal } from './outfit-detail-modal'
import type { Outfit } from '@/lib/types'

interface OutfitsClientProps {
  outfits: Outfit[]
}

export function OutfitsClient({ outfits: initial }: OutfitsClientProps) {
  const [outfits, setOutfits] = useState(initial)
  const [selected, setSelected] = useState<Outfit | null>(null)
  const router = useRouter()
  const atLimit = outfits.length >= 3

  function handleDeleted(id: string) {
    setOutfits(prev => prev.filter(o => o.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  return (
    <div style={{ height: '100%', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div className="of-scroll" style={{ flex: 1, padding: '36px 40px 40px' }}>
        <div className="of-row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
              Saved looks
            </div>
            <h1 className="of-serif" style={{ fontSize: 52, margin: 0, letterSpacing: '-0.02em', lineHeight: 1 }}>
              My Outfits
            </h1>
            <div style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 14 }}>
              <b>{outfits.length}</b> <span style={{ color: 'var(--muted)' }}>/ 3 saved</span>
            </div>
          </div>
          <button
            className={'of-btn ' + (atLimit ? 'of-btn--ghost' : 'of-btn--accent')}
            onClick={() => router.push('/builder')}
            disabled={atLimit}
          >
            <Icons.Plus size={13} />
            New outfit
          </button>
        </div>

        {outfits.length === 0 ? (
          <div style={{ padding: '80px 40px', textAlign: 'center' }}>
            <div className="of-serif" style={{ fontSize: 32, marginBottom: 8 }}>No outfits yet.</div>
            <p style={{ color: 'var(--muted)', maxWidth: 320, marginBottom: 20, marginLeft: 'auto', marginRight: 'auto' }}>
              Head to the Outfit Builder to compose your first look.
            </p>
            <button className="of-btn of-btn--accent" onClick={() => router.push('/builder')}>
              <Icons.Plus size={13} />
              Compose first outfit
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 24,
          }}>
            {outfits.map(o => (
              <OutfitCard
                key={o.id}
                outfit={o}
                onOpen={() => setSelected(o)}
                onDeleted={handleDeleted}
              />
            ))}
            {!atLimit && (
              <NewOutfitTile
                remaining={3 - outfits.length}
                onClick={() => router.push('/builder')}
              />
            )}
          </div>
        )}
      </div>

      {selected && (
        <OutfitDetailModal
          outfit={selected}
          onClose={() => setSelected(null)}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  )
}
