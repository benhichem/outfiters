import Image from 'next/image'
import { GARMENT_COLORS } from '@/lib/constants'
import type { ClothingItem, Category } from '@/lib/types'
import { Icons } from './icons'

const DARK_COLORS = new Set(['ink', 'black', 'forest', 'charcoal', 'denim'])

interface GarmentProps {
  item: ClothingItem
  small?: boolean
  tall?: boolean
}

export function Garment({ item, small, tall }: GarmentProps) {
  const palette = GARMENT_COLORS[item.color] ?? GARMENT_COLORS.bone
  const dark = DARK_COLORS.has(item.color)
  return (
    <div
      className="of-garment"
      style={{ background: palette.hex, aspectRatio: tall ? '3/4' : '1' }}
    >
      {item.image_url ? (
        <Image
          src={item.image_url}
          alt={item.name}
          fill
          loading="eager"
          style={{ objectFit: 'cover' }}
          sizes="200px"
        />
      ) : (
        <>
          <div className="of-garment__texture" />
          <GarmentShape cat={item.category} dark={dark} />
        </>
      )}
      {!small && (
        <div style={{ position: 'absolute', bottom: 8, left: 8 }}>
          <div className="of-garment__label">{item.name}</div>
        </div>
      )}
    </div>
  )
}

interface GarmentShapeProps {
  cat: Category
  dark: boolean
}

export function GarmentShape({ cat, dark }: GarmentShapeProps) {
  const stroke = dark ? 'rgba(255,255,255,0.18)' : 'rgba(26,25,23,0.12)'
  const fill = dark ? 'rgba(255,255,255,0.04)' : 'rgba(26,25,23,0.04)'
  const common = { stroke, fill, strokeWidth: 1 }
  return (
    <svg
      viewBox="0 0 100 100"
      width="62%"
      height="62%"
      style={{ position: 'absolute', opacity: 0.85 }}
    >
      {cat === 'top' && (
        <path d="M28 28 L38 22 L50 26 L62 22 L72 28 L68 42 L62 40 L62 72 L38 72 L38 40 L32 42 Z" {...common} />
      )}
      {cat === 'bottom' && (
        <path d="M34 22 L66 22 L68 40 L62 78 L54 78 L50 42 L46 78 L38 78 L32 40 Z" {...common} />
      )}
      {cat === 'shoes' && (
        <path d="M20 58 L44 54 L62 52 Q78 54 82 62 Q80 68 70 68 L24 68 Q18 66 20 58 Z" {...common} />
      )}
      {cat === 'outerwear' && (
        <path d="M24 28 L38 20 L42 28 L50 30 L58 28 L62 20 L76 28 L72 44 L66 42 L66 78 L34 78 L34 42 L28 44 Z" {...common} />
      )}
      {cat === 'accessory' && (
        <g {...common}>
          <rect x="32" y="32" width="36" height="28" rx="3" />
          <path d="M40 32 Q40 24 50 24 Q60 24 60 32" fill="none" />
        </g>
      )}
    </svg>
  )
}

interface SlotEmptyProps {
  label: string
  onClick: () => void
  tall?: boolean
}

export function SlotEmpty({ label, onClick, tall }: SlotEmptyProps) {
  return (
    <button
      className="of-slot-empty"
      onClick={onClick}
      style={{
        width: '100%',
        aspectRatio: tall ? '3/4' : '1',
        border: '1px dashed var(--hairline-strong)',
        borderRadius: 'var(--r-sm)',
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        color: 'var(--muted)',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        const t = e.currentTarget
        t.style.borderColor = 'var(--accent)'
        t.style.background = 'var(--accent-soft)'
        t.style.color = 'var(--accent)'
      }}
      onMouseLeave={(e) => {
        const t = e.currentTarget
        t.style.borderColor = 'var(--hairline-strong)'
        t.style.background = 'transparent'
        t.style.color = 'var(--muted)'
      }}
    >
      <Icons.Plus size={16} />
      <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
        {label}
      </span>
    </button>
  )
}
