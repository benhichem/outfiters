'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Garment } from '@/components/garment'
import { Icons } from '@/components/icons'
import { FlatLayPreview } from '@/components/builder/flat-lay-preview'
import { saveOutfit, updateOutfit } from '@/actions/outfits'
import { GARMENT_COLORS } from '@/lib/constants'
import type { Category, ClothingItem, Outfit } from '@/lib/types'

const MAX_OUTFITS = 3

const SLOT_ORDER: { id: Category; label: string }[] = [
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'top',       label: 'Top' },
  { id: 'bottom',    label: 'Bottom' },
  { id: 'shoes',     label: 'Shoes' },
  { id: 'accessory', label: 'Accessory' },
]

type Slots = Partial<Record<Category, ClothingItem>>

interface BuilderClientProps {
  items: ClothingItem[]
  prefillOutfit: Outfit | null
  userId: string
  outfitCount: number
}

export default function BuilderClient({ items, prefillOutfit, userId, outfitCount }: BuilderClientProps) {
  const router = useRouter()
  const editingId = prefillOutfit?.id ?? null
  const atLimit = outfitCount >= MAX_OUTFITS && !editingId

  const [slots, setSlots] = useState<Slots>(() => {
    if (!prefillOutfit?.items) return {}
    return Object.fromEntries(
      prefillOutfit.items
        .filter(i => i.clothing_item)
        .map(i => [i.category, i.clothing_item!])
    ) as Slots
  })
  const [outfitName, setOutfitName] = useState(prefillOutfit?.name ?? '')
  const [activeCat, setActiveCat] = useState<Category>('top')
  const [recentlyAdded, setRecentlyAdded] = useState<Category | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const filled = Object.values(slots).filter(Boolean).length
  const canSave = outfitName.trim().length > 0 && filled >= 2 && !atLimit

  const pickItem = (item: ClothingItem) => {
    setSlots(prev => ({ ...prev, [item.category]: item }))
    setRecentlyAdded(item.category)
    setTimeout(() => setRecentlyAdded(null), 600)
  }

  const clearSlot = (cat: Category) => {
    setSlots(prev => {
      const next = { ...prev }
      delete next[cat]
      return next
    })
  }

  const clearAll = () => {
    setSlots({})
    setOutfitName('')
    setError(null)
  }

  const handleSave = async () => {
    setError(null)
    setSaving(true)
    const slotIds = Object.fromEntries(
      Object.entries(slots)
        .filter(([, item]) => item)
        .map(([cat, item]) => [cat, item!.id])
    ) as Partial<Record<Category, string>>
    const result = editingId
      ? await updateOutfit({ id: editingId, name: outfitName, slots: slotIds })
      : await saveOutfit({ name: outfitName, slots: slotIds, userId })
    setSaving(false)
    if (result?.error) { setError(result.error); return }
    router.push('/outfits')
  }

  const filteredItems = items.filter(i => i.category === activeCat)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', height: '100%', overflow: 'hidden' }}>

      {/* Left — wardrobe browser */}
      <div className="of-scroll" style={{ padding: '36px 40px 40px' }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
            {editingId ? 'Editing outfit' : 'Compose a look'}
          </div>
          <h1 className="of-serif" style={{ fontSize: 52, margin: 0, letterSpacing: '-0.02em', lineHeight: 1 }}>
            Outfit Builder
          </h1>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 10 }}>
            Pick a piece for each slot. Watch your outfit come together on the right.
          </div>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {SLOT_ORDER.map(c => {
            const count = items.filter(i => i.category === c.id).length
            const isFilled = !!slots[c.id]
            const isActive = activeCat === c.id
            return (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                style={{
                  padding: '7px 14px',
                  borderRadius: 999,
                  border: '1px solid ' + (isActive ? 'var(--ink)' : 'var(--hairline)'),
                  background: isActive ? 'var(--ink)' : 'transparent',
                  color: isActive ? 'var(--paper)' : 'var(--ink-soft)',
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  fontFamily: 'var(--font-sans)',
                  transition: 'all 0.15s',
                }}
              >
                {c.label}
                <span style={{ fontSize: 10, color: isActive ? 'rgba(255,255,255,0.55)' : 'var(--muted-2)' }}>
                  {count}
                </span>
                {isFilled && (
                  <span style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: isActive ? '#fff' : 'var(--accent)',
                    flexShrink: 0,
                  }} />
                )}
              </button>
            )
          })}
        </div>

        {/* Wardrobe grid */}
        {filteredItems.length === 0 ? (
          <div style={{
            padding: 60,
            textAlign: 'center',
            color: 'var(--muted)',
            background: 'var(--paper)',
            borderRadius: 'var(--r-md)',
            border: '1px solid var(--hairline)',
            fontSize: 13,
          }}>
            No {SLOT_ORDER.find(s => s.id === activeCat)?.label.toLowerCase()} pieces in your wardrobe.
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: 14,
          }}>
            {filteredItems.map(item => {
              const isSelected = slots[item.category]?.id === item.id
              return (
                <div
                  key={item.id}
                  onClick={() => pickItem(item)}
                  className="of-card"
                  style={{
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--accent)' : 'var(--hairline)',
                    boxShadow: isSelected ? '0 0 0 2px var(--accent-soft)' : 'var(--shadow-card)',
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <Garment item={item} small />
                    {isSelected && (
                      <div style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        background: 'var(--accent)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Icons.Check size={11} />
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '10px 12px 12px' }}>
                    <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 3 }}>
                      {GARMENT_COLORS[item.color]?.name ?? item.color}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Right — flat-lay preview sidebar */}
      <div style={{
        background: 'var(--bg)',
        borderLeft: '1px solid var(--hairline)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        <div style={{ flex: 1, overflow: 'auto', padding: '28px 24px 16px' }}>
          <FlatLayPreview
            slots={slots}
            items={items}
            activeCat={activeCat}
            outfitName={outfitName}
            setOutfitName={setOutfitName}
            onPickSlot={setActiveCat}
            onClear={clearSlot}
            recentlyAdded={recentlyAdded}
            filled={filled}
          />
        </div>

        {/* Footer */}
        <div style={{ padding: 22, borderTop: '1px solid var(--hairline)', background: 'var(--paper)', flexShrink: 0 }}>
          {atLimit && (
            <div style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              fontSize: 11,
              marginBottom: 12,
              lineHeight: 1.4,
            }}>
              You've saved {MAX_OUTFITS} outfits — the limit. Delete one to make room.
            </div>
          )}
          {error && (
            <div style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: '#fde8e6',
              color: 'var(--danger)',
              fontSize: 11,
              marginBottom: 12,
              lineHeight: 1.4,
            }}>
              {error}
            </div>
          )}
          <button
            className="of-btn of-btn--primary of-btn--lg"
            onClick={handleSave}
            disabled={!canSave || saving}
            style={{ width: '100%' }}
          >
            {saving
              ? 'Saving…'
              : editingId
                ? 'Save changes'
                : filled < 2
                  ? `Pick ${2 - filled} more`
                  : 'Save outfit'}
            {canSave && !saving && <Icons.Arrow size={12} />}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
            <button className="of-btn of-btn--text of-btn--sm" onClick={clearAll}>
              Clear all
            </button>
            <span className="of-hint">{outfitCount} / {MAX_OUTFITS} outfits saved</span>
          </div>
        </div>
      </div>
    </div>
  )
}
