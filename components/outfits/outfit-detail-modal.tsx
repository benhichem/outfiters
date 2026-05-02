'use client'

import { useRouter } from 'next/navigation'
import { Garment } from '@/components/garment'
import { Icons } from '@/components/icons'
import { GARMENT_COLORS } from '@/lib/constants'
import { deleteOutfit } from '@/actions/outfits'
import type { Outfit, ClothingItem, Category } from '@/lib/types'

const SLOT_ORDER: Category[] = ['outerwear', 'top', 'bottom', 'shoes', 'accessory']

const CAT_LABELS: Record<Category, string> = {
  outerwear: 'Outerwear',
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  accessory: 'Accessories',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

interface OutfitDetailModalProps {
  outfit: Outfit
  onClose: () => void
  onDeleted: (id: string) => void
}

export function OutfitDetailModal({ outfit, onClose, onDeleted }: OutfitDetailModalProps) {
  const router = useRouter()

  const rows = SLOT_ORDER
    .map(cat => ({ cat, item: outfit.items?.find(i => i.category === cat)?.clothing_item }))
    .filter((r): r is { cat: Category; item: ClothingItem } => !!r.item)

  async function handleDelete() {
    await deleteOutfit(outfit.id)
    onDeleted(outfit.id)
    onClose()
  }

  function handleEdit() {
    onClose()
    router.push(`/builder?edit=${outfit.id}`)
  }

  return (
    <div className="of-overlay" onClick={onClose}>
      <div className="of-modal" style={{ width: 460, maxHeight: '92%' }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid var(--hairline)', position: 'relative' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 6 }}>
            Saved outfit · {formatDate(outfit.created_at)}
          </div>
          <div className="of-serif" style={{ fontSize: 32, letterSpacing: '-0.015em', lineHeight: 1.05, paddingRight: 40 }}>
            {outfit.name}
          </div>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 20, right: 20,
              width: 30, height: 30, borderRadius: 999,
              border: '1px solid var(--hairline)', background: 'transparent',
              cursor: 'pointer', color: 'var(--ink-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Icons.X size={13} />
          </button>
        </div>

        <div className="of-scroll" style={{ padding: '20px 28px', flex: 1, overflowY: 'auto' }}>
          {rows.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>No pieces in this outfit.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {rows.map(({ cat, item }, i) => (
                <div key={cat} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ width: 72, flexShrink: 0 }}>
                    <Garment item={item} small tall />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
                      {CAT_LABELS[cat]}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </div>
                    <div className="of-row of-gap-2">
                      <span className="of-tag">
                        <span className="of-color-dot" style={{ background: GARMENT_COLORS[item.color].dot }} />
                        {GARMENT_COLORS[item.color].name}
                      </span>
                    </div>
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 10, color: 'var(--muted-2)', letterSpacing: '0.08em' }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ padding: '18px 28px', borderTop: '1px solid var(--hairline)', background: 'var(--bg)' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>
            Palette
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {rows.map(({ cat, item }) => {
              const c = GARMENT_COLORS[item.color]
              return (
                <div
                  key={cat}
                  title={`${c.name} · ${item.name}`}
                  style={{
                    width: 36, height: 36, borderRadius: 6,
                    background: c.hex,
                    border: '1px solid rgba(26,25,23,0.08)',
                    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)',
                  }}
                />
              )
            })}
            {rows.length === 0 && <div className="of-hint">No colors yet.</div>}
          </div>
        </div>

        <div className="of-row" style={{ justifyContent: 'space-between', padding: '14px 22px 16px', borderTop: '1px solid var(--hairline)' }}>
          <button className="of-btn of-btn--text" onClick={handleDelete} style={{ color: 'var(--danger)' }}>
            <Icons.Trash size={12} />
            Delete
          </button>
          <div className="of-row of-gap-2">
            <button className="of-btn of-btn--ghost" onClick={onClose}>Close</button>
            <button className="of-btn of-btn--primary" onClick={handleEdit}>
              <Icons.Edit size={12} />
              Edit outfit
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
