'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Garment } from '@/components/garment'
import { Icons } from '@/components/icons'
import { deleteOutfit } from '@/actions/outfits'
import type { Outfit, ClothingItem, Category } from '@/lib/types'

const SLOT_ORDER: Category[] = ['outerwear', 'top', 'bottom', 'shoes', 'accessory']

const CAT_LABELS: Record<Category, string> = {
  outerwear: 'Outer',
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  accessory: 'Acc.',
}

function getItemByCategory(outfit: Outfit, cat: Category): ClothingItem | undefined {
  return outfit.items?.find(i => i.category === cat)?.clothing_item
}

interface OutfitCardProps {
  outfit: Outfit
  onOpen: () => void
  onDeleted: (id: string) => void
}

export function OutfitCard({ outfit, onOpen, onDeleted }: OutfitCardProps) {
  const [hover, setHover] = useState(false)
  const router = useRouter()
  const filledItems = SLOT_ORDER.map(cat => getItemByCategory(outfit, cat)).filter(Boolean)

  async function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    if (!confirm(`Delete "${outfit.name}"? This cannot be undone.`)) return
    await deleteOutfit(outfit.id)
    onDeleted(outfit.id)
  }

  function handleEdit(e: React.MouseEvent) {
    e.stopPropagation()
    router.push(`/builder?edit=${outfit.id}`)
  }

  return (
    <div
      className="of-card"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onOpen}
      style={{
        transition: 'all 0.18s',
        transform: hover ? 'translateY(-2px)' : 'none',
        boxShadow: hover ? 'var(--shadow-lift)' : 'var(--shadow-card)',
        cursor: 'pointer',
      }}
    >
      <div style={{ background: 'var(--bg)', padding: 16, borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, minHeight: 120 }}>
          {SLOT_ORDER.map(cat => {
            const item = getItemByCategory(outfit, cat)
            if (item) {
              return (
                <div key={cat} style={{ borderRadius: 6, overflow: 'hidden' }}>
                  <Garment item={item} small tall />
                </div>
              )
            }
            return (
              <div key={cat} style={{
                aspectRatio: '3/4',
                borderRadius: 6,
                border: '1px dashed var(--hairline-strong)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent',
              }}>
                <div style={{
                  fontSize: 8,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--muted-2)',
                  transform: 'rotate(-90deg)',
                  whiteSpace: 'nowrap',
                }}>
                  {CAT_LABELS[cat]}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="of-row" style={{ justifyContent: 'space-between', padding: '16px 20px', alignItems: 'flex-start' }}>
        <div style={{ minWidth: 0 }}>
          <div className="of-serif" style={{ fontSize: 22, letterSpacing: '-0.01em', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {outfit.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.02em' }}>
            {filledItems.length} pieces
          </div>
        </div>
        <div className="of-row of-gap-2" style={{ opacity: hover ? 1 : 0.5, transition: 'opacity 0.15s', flexShrink: 0 }}>
          <button
            onClick={handleEdit}
            style={{
              width: 30, height: 30, borderRadius: 999,
              border: '1px solid var(--hairline)', background: 'var(--paper)',
              cursor: 'pointer', color: 'var(--ink-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            title="Edit"
          >
            <Icons.Edit size={12} />
          </button>
          <button
            onClick={handleDelete}
            style={{
              width: 30, height: 30, borderRadius: 999,
              border: '1px solid var(--hairline)', background: 'var(--paper)',
              cursor: 'pointer', color: 'var(--ink-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            title="Delete"
          >
            <Icons.Trash size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}
