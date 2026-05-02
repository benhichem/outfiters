// OUTFITERS — seed data + shared helpers
// Garment palette: muted, editorial colors.
window.OF_GARMENT_COLORS = {
  ivory:     { name: 'Ivory',   hex: '#EFE9DD', dot: '#E8DFCD' },
  bone:      { name: 'Bone',    hex: '#E4DCCC', dot: '#D9CEB8' },
  sand:      { name: 'Sand',    hex: '#CDB89A', dot: '#BFA684' },
  clay:      { name: 'Clay',    hex: '#B57E5A', dot: '#A86A46' },
  olive:     { name: 'Olive',   hex: '#7B7A5A', dot: '#6E6D4F' },
  forest:    { name: 'Forest',  hex: '#3E4A3B', dot: '#324032' },
  ink:       { name: 'Ink',     hex: '#2A2723', dot: '#1A1917' },
  charcoal:  { name: 'Charcoal',hex: '#5E5A54', dot: '#4A4640' },
  slate:     { name: 'Slate',   hex: '#6E7781', dot: '#5C646E' },
  denim:     { name: 'Denim',   hex: '#4A6077', dot: '#3E5167' },
  rust:      { name: 'Rust',    hex: '#9B5A3F', dot: '#874A32' },
  cream:     { name: 'Cream',   hex: '#F3EDDD', dot: '#E9E1CC' },
  camel:     { name: 'Camel',   hex: '#B0926A', dot: '#9E7F56' },
  black:     { name: 'Black',   hex: '#1A1917', dot: '#0E0D0C' },
  white:     { name: 'White',   hex: '#F7F5F1', dot: '#E4DFD4' },
};

window.OF_CATEGORIES = [
  { id: 'top',       label: 'Top' },
  { id: 'bottom',    label: 'Bottom' },
  { id: 'shoes',     label: 'Shoes' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'accessory', label: 'Accessories' },
];

window.OF_SEED_ITEMS = [
  { id: 'i1',  name: 'Oversized poplin shirt',      category: 'top',       color: 'ivory',    added: 'Mar 12' },
  { id: 'i2',  name: 'Merino crewneck',             category: 'top',       color: 'charcoal', added: 'Mar 14' },
  { id: 'i3',  name: 'Striped breton tee',          category: 'top',       color: 'bone',     added: 'Mar 18' },
  { id: 'i4',  name: 'Silk camisole',               category: 'top',       color: 'cream',    added: 'Mar 21' },
  { id: 'i5',  name: 'Pleated wool trouser',        category: 'bottom',    color: 'olive',    added: 'Mar 22' },
  { id: 'i6',  name: 'Raw selvedge jean',           category: 'bottom',    color: 'denim',    added: 'Mar 24' },
  { id: 'i7',  name: 'Bias midi skirt',             category: 'bottom',    color: 'ink',      added: 'Mar 27' },
  { id: 'i8',  name: 'Carpenter chino',             category: 'bottom',    color: 'sand',     added: 'Apr 02' },
  { id: 'i9',  name: 'Leather penny loafer',        category: 'shoes',     color: 'ink',      added: 'Apr 03' },
  { id: 'i10', name: 'Suede desert boot',           category: 'shoes',     color: 'camel',    added: 'Apr 05' },
  { id: 'i11', name: 'Canvas court sneaker',        category: 'shoes',     color: 'white',    added: 'Apr 08' },
  { id: 'i12', name: 'Waxed trench coat',           category: 'outerwear', color: 'clay',     added: 'Apr 09' },
  { id: 'i13', name: 'Felted wool blazer',          category: 'outerwear', color: 'forest',   added: 'Apr 12' },
  { id: 'i14', name: 'Shearling-lined jacket',      category: 'outerwear', color: 'bone',     added: 'Apr 14' },
  { id: 'i15', name: 'Cashmere scarf',              category: 'accessory', color: 'rust',     added: 'Apr 16' },
  { id: 'i16', name: 'Woven leather belt',          category: 'accessory', color: 'camel',    added: 'Apr 17' },
  { id: 'i17', name: 'Acetate sunglasses',          category: 'accessory', color: 'ink',      added: 'Apr 19' },
  { id: 'i18', name: 'Structured tote',             category: 'accessory', color: 'clay',     added: 'Apr 20' },
];

window.OF_SEED_OUTFITS = [
  {
    id: 'o1',
    name: 'Sunday market',
    date: 'Apr 18',
    slots: { top: 'i3', bottom: 'i6', shoes: 'i11', outerwear: 'i14', accessory: 'i15' }
  },
  {
    id: 'o2',
    name: 'Studio Monday',
    date: 'Apr 14',
    slots: { top: 'i2', bottom: 'i5', shoes: 'i9', outerwear: 'i13', accessory: 'i17' }
  },
];

window.OF_CAT_LABEL = (id) => (window.OF_CATEGORIES.find(c => c.id === id) || {}).label || id;
window.OF_ITEM_BY_ID = (items, id) => items.find(i => i.id === id);
