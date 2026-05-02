'use client'

import Image from 'next/image'
import { GarmentShape } from '@/components/garment'
import { Icons } from '@/components/icons'
import { GARMENT_COLORS } from '@/lib/constants'
import type { Category, ClothingItem } from '@/lib/types'

const DARK_COLORS = new Set(['ink', 'black', 'forest', 'charcoal', 'denim'])

const SLOT_ORDER: { id: Category; label: string }[] = [
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'top',       label: 'Top' },
  { id: 'bottom',    label: 'Bottom' },
  { id: 'shoes',     label: 'Shoes' },
  { id: 'accessory', label: 'Accessory' },
]

interface SlotDims {
  w: number
  h: number
  rot: number
  ml: number | 'auto'
  abs?: true
}

const SLOT_DIMS: Record<Category, SlotDims> = {
  outerwear: { w: 240, h: 140, rot: -1.5, ml: 'auto' },
  top:       { w: 200, h: 110, rot:  1,   ml: 30 },
  bottom:    { w: 170, h: 130, rot: -0.5, ml: 14 },
  shoes:     { w: 140, h: 70,  rot:  2,   ml: 50 },
  accessory: { w: 76,  h: 76,  rot: -4,   ml: 0, abs: true },
}

interface FlatLaySlotProps {
  slot: { id: Category; label: string }
  item: ClothingItem | null
  isActive: boolean
  animated: boolean
  isFirst: boolean
  onClick: () => void
  onClear: () => void
}

function FlatLaySlot({ slot, item, isActive, animated, isFirst, onClick, onClear }: FlatLaySlotProps) {
  const dims = SLOT_DIMS[slot.id]

  const baseStyle: React.CSSProperties = dims.abs
    ? {
        position: 'absolute',
        right: 22,
        top: 110,
        width: dims.w,
        height: dims.h,
        borderRadius: 999,
        transform: `rotate(${dims.rot}deg)`,
      }
    : {
        width: dims.w,
        height: dims.h,
        marginTop: isFirst ? 0 : -14,
        marginLeft: dims.ml === 'auto' ? 'auto' : dims.ml,
        marginRight: dims.ml === 'auto' ? 'auto' : 0,
        borderRadius: 10,
        transform: `rotate(${dims.rot}deg)`,
      }

  if (!item) {
    return (
      <div
        onClick={onClick}
        style={{
          ...baseStyle,
          position: dims.abs ? 'absolute' : 'relative',
          border: '1.5px dashed ' + (isActive ? 'var(--accent)' : 'rgba(26,25,23,0.18)'),
          background: isActive ? 'rgba(185,106,74,0.05)' : 'transparent',
          color: isActive ? 'var(--accent)' : 'rgba(26,25,23,0.32)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 9,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'all 0.15s',
          overflow: 'hidden',
        }}
      >
        {slot.label}
      </div>
    )
  }

  const color = GARMENT_COLORS[item.color] ?? GARMENT_COLORS.bone
  const dark = DARK_COLORS.has(item.color)

  return (
    <div
      onClick={onClick}
      className="of-flat-slot"
      style={{
        ...baseStyle,
        position: dims.abs ? 'absolute' : 'relative',
        overflow: 'hidden',
        boxShadow: '0 1px 0 rgba(255,255,255,0.5) inset, 0 1px 2px rgba(26,25,23,0.06), 0 6px 14px rgba(26,25,23,0.05)',
        cursor: 'pointer',
        animation: animated ? 'lop-fadein .55s cubic-bezier(.2,.7,.3,1) both' : 'none',
        zIndex: animated ? 10 : 'auto',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, background: color.hex }}>
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            loading="eager"
            style={{ objectFit: 'cover' }}
            sizes="240px"
          />
        ) : (
          <>
            <div className="of-garment__texture" />
            <GarmentShape cat={item.category} dark={dark} />
          </>
        )}
      </div>
      <div style={{
        position: 'absolute',
        bottom: 6,
        left: 8,
        fontFamily: 'ui-monospace, monospace',
        fontSize: 8,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(247,245,241,0.85)' : 'rgba(26,25,23,0.55)',
        background: dark ? 'rgba(26,25,23,0.4)' : 'rgba(247,245,241,0.7)',
        backdropFilter: 'blur(4px)',
        padding: '2px 6px',
        borderRadius: 3,
        whiteSpace: 'nowrap',
        maxWidth: 'calc(100% - 28px)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {item.name}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onClear() }}
        className="of-flat-clear"
        style={{
          position: 'absolute',
          top: 6,
          right: 6,
          width: 20,
          height: 20,
          borderRadius: 999,
          background: 'rgba(247,245,241,0.92)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#1A1917',
          boxShadow: '0 1px 3px rgba(26,25,23,0.18)',
          opacity: 0,
          transition: 'opacity .15s',
        }}
      >
        <Icons.X size={10} />
      </button>
    </div>
  )
}

interface FlatLayPreviewProps {
  slots: Partial<Record<Category, ClothingItem>>
  items: ClothingItem[]
  activeCat: Category
  outfitName: string
  setOutfitName: (name: string) => void
  onPickSlot: (cat: Category) => void
  onClear: (cat: Category) => void
  recentlyAdded: Category | null
  filled: number
}

export function FlatLayPreview({
  slots,
  items,
  activeCat,
  outfitName,
  setOutfitName,
  onPickSlot,
  onClear,
  recentlyAdded,
  filled,
}: FlatLayPreviewProps) {
  const palette = SLOT_ORDER
    .map(o => slots[o.id])
    .filter(Boolean)
    .map(item => GARMENT_COLORS[item!.color])

  return (
    <div style={{
      background: '#F3EDDD',
      borderRadius: 18,
      border: '1px solid #E4DCCC',
      boxShadow: '0 1px 2px rgba(26,25,23,.04), 0 14px 32px rgba(26,25,23,.05)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid rgba(26,25,23,.06)' }}>
        <div style={{
          fontSize: 10,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          fontWeight: 500,
          marginBottom: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span style={{
            width: 6,
            height: 6,
            borderRadius: 999,
            background: 'var(--accent)',
            animation: 'lop-pulse 2s ease-in-out infinite',
            flexShrink: 0,
          }} />
          Live preview
        </div>
        <input
          value={outfitName}
          onChange={e => setOutfitName(e.target.value)}
          placeholder="Untitled outfit"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 26,
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            width: '100%',
            color: 'var(--ink)',
            padding: 0,
            borderBottom: '1px dashed transparent',
            transition: 'border-color 0.15s',
          }}
          onFocus={e => { e.target.style.borderBottomColor = 'rgba(185,106,74,0.5)' }}
          onBlur={e => { e.target.style.borderBottomColor = 'transparent' }}
        />
        <div style={{ marginTop: 4, fontSize: 11, color: 'var(--muted)' }}>
          {filled} of 5 pieces
        </div>
      </div>

      {/* Flat-lay stack */}
      <div style={{ position: 'relative', padding: '22px 28px 16px', minHeight: 380 }}>
        {SLOT_ORDER.map((o, i) => {
          const item = slots[o.id] ?? null
          return (
            <FlatLaySlot
              key={o.id}
              slot={o}
              item={item}
              isActive={activeCat === o.id}
              animated={recentlyAdded === o.id}
              isFirst={i === 0}
              onClick={() => onPickSlot(o.id)}
              onClear={() => onClear(o.id)}
            />
          )
        })}
      </div>

      {/* Palette */}
      <div style={{
        padding: '14px 20px 16px',
        borderTop: '1px solid rgba(26,25,23,.06)',
        background: 'rgba(247,241,225,0.5)',
      }}>
        <div style={{
          fontSize: 10,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          marginBottom: 8,
          fontWeight: 500,
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <span>Palette</span>
          <span style={{ fontFamily: 'ui-monospace, monospace', textTransform: 'none', letterSpacing: '0.06em' }}>
            {palette.length} hue{palette.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 5, height: 22 }}>
          {palette.length === 0 ? (
            [1, 2, 3].map(i => (
              <div
                key={i}
                style={{ flex: 0.5, borderRadius: 4, border: '1px dashed rgba(26,25,23,0.10)' }}
              />
            ))
          ) : (
            palette.map((c, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  borderRadius: 4,
                  background: c.hex,
                  boxShadow: 'inset 0 0 0 1px rgba(26,25,23,0.08), inset 0 0 0 2px rgba(255,255,255,0.18)',
                  transition: 'flex .35s cubic-bezier(.2,.7,.3,1), background .25s',
                }}
                title={c.name}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
