'use client'

import { useState, useRef, useEffect, useTransition } from 'react'
import { CATEGORIES, GARMENT_COLORS } from '@/lib/constants'
import { Icons } from '@/components/icons'
import { addItem } from '@/actions/clothing'

const MAX_ITEMS = 20

interface Props {
  itemCount: number
  onClose: () => void
}

export function AddItemModal({ itemCount, onClose }: Props) {
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [category, setCategory] = useState('top')
  const [color, setColor] = useState('clay')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const fileRef = useRef<HTMLInputElement>(null)

  const canSave = name.trim().length > 0 && file !== null

  function handleFile(f: File) {
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  function handleSubmit() {
    if (!canSave || !file) return
    setError(null)
    const fd = new FormData()
    fd.append('image', file)
    fd.append('name', name.trim())
    fd.append('description', desc.trim())
    fd.append('category', category)
    fd.append('color', color)
    startTransition(async () => {
      const result = await addItem(fd)
      if (result.error) {
        setError(result.error)
      } else {
        onClose()
      }
    })
  }

  return (
    <div className="of-overlay" onClick={onClose}>
      <div className="of-modal" style={{ width: 720 }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="of-row" style={{ justifyContent: 'space-between', padding: '22px 28px', borderBottom: '1px solid var(--hairline)', flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
              New piece · {itemCount + 1} of {MAX_ITEMS}
            </div>
            <div className="of-serif" style={{ fontSize: 22, letterSpacing: '-0.01em' }}>Add to wardrobe</div>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 999,
            border: '1px solid var(--hairline)', background: 'transparent',
            cursor: 'pointer', color: 'var(--ink-soft)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icons.X size={14} />
          </button>
        </div>

        {/* Body */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 28, padding: 28, overflowY: 'auto' }}>
          {/* Upload area */}
          <div>
            <label className="of-label">Photo</label>
            <div
              onClick={() => fileRef.current?.click()}
              style={{
                aspectRatio: '3/4',
                borderRadius: 'var(--r-sm)',
                border: preview ? '1px solid var(--hairline)' : '1px dashed var(--hairline-strong)',
                background: 'var(--bg)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
              ) : (
                <>
                  <div style={{ color: 'var(--muted)', marginBottom: 10 }}>
                    <Icons.Upload size={22} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-soft)' }}>
                    Drop image here
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                    or click to upload
                  </div>
                </>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              style={{ display: 'none' }}
              onChange={e => {
                const f = e.target.files?.[0]
                if (f) handleFile(f)
              }}
            />
            <div className="of-hint" style={{ marginTop: 8 }}>
              JPG, PNG, or WEBP · max 5MB
            </div>
          </div>

          {/* Form fields */}
          <div className="of-col of-gap-4">
            <div>
              <label className="of-label">Name</label>
              <input
                className="of-input"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Linen overshirt"
                autoFocus
              />
            </div>
            <div>
              <label className="of-label">Describe your item</label>
              <textarea
                className="of-textarea"
                rows={3}
                value={desc}
                onChange={e => setDesc(e.target.value)}
                placeholder="Give as much detail as possible — fabric, fit, brand, occasion"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label className="of-label">Category</label>
                <CustomSelect
                  value={category}
                  onChange={setCategory}
                  options={CATEGORIES.map(c => ({ value: c.id, label: c.label }))}
                />
              </div>
              <div>
                <label className="of-label">Color</label>
                <CustomSelect
                  value={color}
                  onChange={setColor}
                  swatch
                  options={Object.entries(GARMENT_COLORS).map(([id, c]) => ({ value: id, label: c.name, dot: c.dot }))}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="of-row" style={{ justifyContent: 'space-between', padding: '16px 28px', borderTop: '1px solid var(--hairline)', background: 'var(--bg)', flexShrink: 0 }}>
          <div>
            {error ? (
              <span style={{ fontSize: 12, color: 'var(--danger)' }}>{error}</span>
            ) : (
              <div className="of-hint">
                {MAX_ITEMS - itemCount} {MAX_ITEMS - itemCount === 1 ? 'slot' : 'slots'} remaining
              </div>
            )}
          </div>
          <div className="of-row of-gap-2">
            <button className="of-btn of-btn--ghost" onClick={onClose} disabled={isPending}>Cancel</button>
            <button
              className="of-btn of-btn--primary"
              onClick={handleSubmit}
              disabled={!canSave || isPending}
            >
              {isPending ? 'Uploading…' : 'Add to wardrobe'}
              {!isPending && <Icons.Arrow size={12} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface SelectOption {
  value: string
  label: string
  dot?: string
}

function CustomSelect({ value, onChange, options, swatch }: {
  value: string
  onChange: (v: string) => void
  options: SelectOption[]
  swatch?: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = options.find(o => o.value === value)

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="of-input"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          textAlign: 'left', cursor: 'pointer',
        }}
      >
        <span className="of-row of-gap-2">
          {swatch && current?.dot && <span className="of-color-dot" style={{ background: current.dot }} />}
          {current?.label}
        </span>
        <Icons.Chevron size={12} />
      </button>
      {open && (
        <div className="of-scroll" style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
          background: 'var(--paper)',
          border: '1px solid var(--hairline)',
          borderRadius: 'var(--r-sm)',
          boxShadow: 'var(--shadow-lift)',
          padding: 4,
          zIndex: 5,
          maxHeight: 220,
        }}>
          {options.map(o => (
            <div
              key={o.value}
              onClick={() => { onChange(o.value); setOpen(false) }}
              style={{
                padding: '8px 10px',
                borderRadius: 6,
                cursor: 'pointer',
                fontSize: 13,
                display: 'flex', alignItems: 'center', gap: 8,
                background: o.value === value ? 'var(--bg)' : 'transparent',
              }}
              onMouseEnter={e => { if (o.value !== value) e.currentTarget.style.background = 'var(--bg)' }}
              onMouseLeave={e => { if (o.value !== value) e.currentTarget.style.background = 'transparent' }}
            >
              {swatch && o.dot && <span className="of-color-dot" style={{ background: o.dot }} />}
              <span style={{ flex: 1 }}>{o.label}</span>
              {o.value === value && <Icons.Check size={12} />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
