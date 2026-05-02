export const GARMENT_COLORS = {
  ivory:    { name: 'Ivory',    hex: '#EFE9DD', dot: '#E8DFCD' },
  bone:     { name: 'Bone',     hex: '#E4DCCC', dot: '#D9CEB8' },
  sand:     { name: 'Sand',     hex: '#CDB89A', dot: '#BFA684' },
  clay:     { name: 'Clay',     hex: '#B57E5A', dot: '#A86A46' },
  olive:    { name: 'Olive',    hex: '#7B7A5A', dot: '#6E6D4F' },
  forest:   { name: 'Forest',   hex: '#3E4A3B', dot: '#324032' },
  ink:      { name: 'Ink',      hex: '#2A2723', dot: '#1A1917' },
  charcoal: { name: 'Charcoal', hex: '#5E5A54', dot: '#4A4640' },
  slate:    { name: 'Slate',    hex: '#6E7781', dot: '#5C646E' },
  denim:    { name: 'Denim',    hex: '#4A6077', dot: '#3E5167' },
  rust:     { name: 'Rust',     hex: '#9B5A3F', dot: '#874A32' },
  cream:    { name: 'Cream',    hex: '#F3EDDD', dot: '#E9E1CC' },
  camel:    { name: 'Camel',    hex: '#B0926A', dot: '#9E7F56' },
  black:    { name: 'Black',    hex: '#1A1917', dot: '#0E0D0C' },
  white:    { name: 'White',    hex: '#F7F5F1', dot: '#E4DFD4' },
} as const

export const CATEGORIES = [
  { id: 'top',       label: 'Top' },
  { id: 'bottom',    label: 'Bottom' },
  { id: 'shoes',     label: 'Shoes' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'accessory', label: 'Accessories' },
] as const
