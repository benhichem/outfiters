'use client'

import { useState } from 'react'
import type { ClothingItem } from '@/lib/types'
import { CATEGORIES } from '@/lib/constants'
import { Icons } from '@/components/icons'
import { ItemCard } from './item-card'
import { AddItemModal } from './add-item-modal'

const MAX_ITEMS = 20

interface Props {
  items: ClothingItem[]
}

export function WardrobeClient({ items }: Props) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  const filtered = items.filter(item => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const atLimit = items.length >= MAX_ITEMS

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '36px 40px 20px', flexShrink: 0 }}>
        <div className="of-row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
              Your archive
            </div>
            <h1 className="of-serif" style={{ fontSize: 52, margin: 0, letterSpacing: '-0.02em', lineHeight: 1 }}>
              Wardrobe
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
              <span style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
                <b style={{ color: 'var(--ink)' }}>{items.length}</b>{' '}
                <span style={{ color: 'var(--muted)' }}>/ {MAX_ITEMS} pieces</span>
              </span>
              <div className="of-meter" style={{ width: 160 }}>
                <div className="of-meter__fill" style={{ width: `${(items.length / MAX_ITEMS) * 100}%` }} />
              </div>
            </div>
          </div>

          <div className="of-row of-gap-3">
            <div className="of-row of-gap-2" style={{
              background: 'var(--paper)',
              border: '1px solid var(--hairline)',
              borderRadius: 999,
              padding: '8px 14px',
              width: 220,
            }}>
              <Icons.Search size={13} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search pieces"
                style={{
                  border: 'none', outline: 'none', background: 'transparent',
                  fontSize: 13, width: '100%',
                  color: 'var(--ink)',
                }}
              />
            </div>
            {atLimit ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button className="of-btn of-btn--ghost" disabled>
                  <Icons.Plus size={13} />
                  Add item
                </button>
                <span style={{ fontSize: 11, color: 'var(--muted)' }}>Wardrobe full</span>
              </div>
            ) : (
              <button className="of-btn of-btn--accent" onClick={() => setShowAddModal(true)}>
                <Icons.Plus size={13} />
                Add item
              </button>
            )}
          </div>
        </div>

        {/* Category filter chips */}
        <div className="of-row of-gap-2" style={{ flexWrap: 'wrap' }}>
          <FilterChip label="All" count={items.length} active={activeCategory === 'all'} onClick={() => setActiveCategory('all')} />
          {CATEGORIES.map(c => {
            const n = items.filter(i => i.category === c.id).length
            return (
              <FilterChip key={c.id} label={c.label} count={n} active={activeCategory === c.id} onClick={() => setActiveCategory(c.id)} />
            )
          })}
        </div>
      </div>

      {/* Scrollable grid */}
      <div className="of-scroll" style={{ flex: 1, padding: '8px 40px 40px' }}>
        {filtered.length === 0 ? (
          <EmptyState onAdd={() => setShowAddModal(true)} atLimit={atLimit} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: 20,
          }}>
            {filtered.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
            {!atLimit && activeCategory === 'all' && !search && (
              <AddTile onClick={() => setShowAddModal(true)} />
            )}
          </div>
        )}
      </div>

      {showAddModal && (
        <AddItemModal itemCount={items.length} onClose={() => setShowAddModal(false)} />
      )}
    </div>
  )
}

function FilterChip({ label, count, active, onClick }: {
  label: string; count: number; active: boolean; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '7px 14px',
        borderRadius: 999,
        border: '1px solid ' + (active ? 'var(--ink)' : 'var(--hairline)'),
        background: active ? 'var(--ink)' : 'transparent',
        color: active ? 'var(--paper)' : 'var(--ink-soft)',
        fontSize: 12, fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.15s',
        display: 'inline-flex', alignItems: 'center', gap: 7,
      }}
    >
      {label}
      <span style={{
        fontSize: 10,
        color: active ? 'rgba(255,255,255,0.55)' : 'var(--muted-2)',
        fontVariantNumeric: 'tabular-nums',
      }}>
        {count}
      </span>
    </button>
  )
}

function AddTile({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="of-card"
      style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: 0, minHeight: 260,
        background: 'transparent',
        border: '1px dashed var(--hairline-strong)',
        boxShadow: 'none',
        cursor: 'pointer',
        color: 'var(--muted)',
        gap: 10, transition: 'all 0.15s',
        width: '100%',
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
        Add piece
      </div>
    </button>
  )
}

function EmptyState({ onAdd, atLimit }: { onAdd: () => void; atLimit: boolean }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 40px', textAlign: 'center',
    }}>
      <div className="of-serif" style={{ fontSize: 32, marginBottom: 8 }}>Your archive is empty.</div>
      <p style={{ color: 'var(--muted)', maxWidth: 320, marginBottom: 20 }}>
        Start by adding the first piece. Photograph, name, tag, and stow it away.
      </p>
      {!atLimit && (
        <button className="of-btn of-btn--accent" onClick={onAdd}>
          <Icons.Plus size={13} />
          Add first piece
        </button>
      )}
    </div>
  )
}
