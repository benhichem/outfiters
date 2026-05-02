'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import type { ClothingItem } from '@/lib/types'
import { GARMENT_COLORS, CATEGORIES } from '@/lib/constants'
import { Icons } from '@/components/icons'
import { deleteItem } from '@/actions/clothing'

interface Props {
  item: ClothingItem
}

export function ItemCard({ item }: Props) {
  const [hover, setHover] = useState(false)
  const [isPending, startTransition] = useTransition()
  const palette = GARMENT_COLORS[item.color] ?? GARMENT_COLORS.bone
  const catLabel = CATEGORIES.find(c => c.id === item.category)?.label ?? item.category

  function handleDelete() {
    if (!confirm(`Delete "${item.name}"? This cannot be undone.`)) return
    startTransition(async () => {
      await deleteItem(item.id)
    })
  }

  return (
    <div
      className="of-card"
      style={{
        transition: 'all 0.18s',
        transform: hover ? 'translateY(-2px)' : 'none',
        boxShadow: hover ? 'var(--shadow-lift)' : 'var(--shadow-card)',
        opacity: isPending ? 0.5 : 1,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden' }}>
        <Image
          src={item.image_url}
          alt={item.name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 50vw, 200px"
        />
        {hover && !isPending && (
          <button
            onClick={handleDelete}
            style={{
              position: 'absolute', top: 8, right: 8,
              width: 28, height: 28, borderRadius: 999,
              border: 'none', background: 'var(--paper)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--ink-soft)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <Icons.Trash size={12} />
          </button>
        )}
      </div>
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{
          fontSize: 13, fontWeight: 500, color: 'var(--ink)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          marginBottom: 8,
        }}>
          {item.name}
        </div>
        <div className="of-row of-gap-2" style={{ flexWrap: 'wrap' }}>
          <span className="of-tag">{catLabel}</span>
          <span className="of-tag">
            <span className="of-color-dot" style={{ background: palette.dot }} />
            {palette.name}
          </span>
        </div>
      </div>
    </div>
  )
}
