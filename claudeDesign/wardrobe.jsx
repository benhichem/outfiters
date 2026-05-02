/* global React, Icon, Garment, Nav */
// OUTFITERS — Wardrobe page + Add Item modal

const MAX_ITEMS = 20;

function WardrobePage({ items, onAdd, onDelete, onNav, onSignOut, onOpenAdd, addOpen, onCloseAdd }) {
  const [filter, setFilter] = React.useState('all');
  const [search, setSearch] = React.useState('');

  const filtered = items.filter(i => {
    if (filter !== 'all' && i.category !== filter) return false;
    if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const atLimit = items.length >= MAX_ITEMS;

  return (
    <div className="of-app of-col" style={{ height: '100%' }}>
      <Nav page="wardrobe" onNav={onNav} onSignOut={onSignOut} />

      <div className="of-col" style={{ flex: 1, overflow: 'hidden' }}>
        {/* Page header */}
        <div style={{ padding: '36px 40px 20px' }}>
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
                  <b style={{ color: 'var(--ink)' }}>{items.length}</b> <span style={{ color: 'var(--muted)' }}>/ {MAX_ITEMS} pieces</span>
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
                <Icon.Search size={13} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search pieces"
                  style={{
                    border: 'none', outline: 'none', background: 'transparent',
                    fontSize: 13, width: '100%', fontFamily: 'var(--sans)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
              <button
                className={'of-btn ' + (atLimit ? 'of-btn--ghost' : 'of-btn--accent')}
                onClick={onOpenAdd}
                disabled={atLimit}
              >
                <Icon.Plus size={13} />
                Add item
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="of-row of-gap-2">
            <FilterChip label="All" count={items.length} active={filter === 'all'} onClick={() => setFilter('all')} />
            {window.OF_CATEGORIES.map(c => {
              const n = items.filter(i => i.category === c.id).length;
              return (
                <FilterChip key={c.id} label={c.label} count={n} active={filter === c.id} onClick={() => setFilter(c.id)} />
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="of-scroll" style={{ flex: 1, padding: '8px 40px 40px' }}>
          {filtered.length === 0 ? (
            <EmptyState onAdd={onOpenAdd} />
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: 20,
            }}>
              {filtered.map(item => (
                <ItemCard key={item.id} item={item} onDelete={onDelete} />
              ))}
              {!atLimit && filter === 'all' && !search && (
                <AddTile onClick={onOpenAdd} />
              )}
            </div>
          )}
        </div>
      </div>

      {addOpen && <AddItemModal onClose={onCloseAdd} onAdd={onAdd} itemCount={items.length} />}
    </div>
  );
}

function FilterChip({ label, count, active, onClick }) {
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
        fontFamily: 'var(--sans)',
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
  );
}

function ItemCard({ item, onDelete }) {
  const [hover, setHover] = React.useState(false);
  const palette = window.OF_GARMENT_COLORS[item.color];
  return (
    <div
      className="of-card"
      style={{ transition: 'all 0.18s', transform: hover ? 'translateY(-2px)' : 'none', boxShadow: hover ? 'var(--shadow-lift)' : 'var(--shadow-card)' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{ position: 'relative' }}>
        <Garment item={item} small />
        {hover && onDelete && (
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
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
            <Icon.Trash size={12} />
          </button>
        )}
      </div>
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{
          fontSize: 13, fontWeight: 500, color: 'var(--ink)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          marginBottom: 8,
        }}>{item.name}</div>
        <div className="of-row of-gap-2" style={{ flexWrap: 'wrap' }}>
          <span className="of-tag">{window.OF_CAT_LABEL(item.category)}</span>
          <span className="of-tag">
            <span className="of-color-dot" style={{ background: palette.dot }} />
            {palette.name}
          </span>
        </div>
      </div>
    </div>
  );
}

function AddTile({ onClick }) {
  return (
    <button onClick={onClick} className="of-card" style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 0,
      aspectRatio: 'auto',
      minHeight: 260,
      background: 'transparent',
      border: '1px dashed var(--hairline-strong)',
      boxShadow: 'none',
      cursor: 'pointer',
      color: 'var(--muted)',
      gap: 10,
      transition: 'all 0.15s',
    }}
    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-soft)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--hairline-strong)'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.background = 'transparent'; }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 999,
        border: '1px solid currentColor',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon.Plus size={16} />
      </div>
      <div style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
        Add piece
      </div>
    </button>
  );
}

function EmptyState({ onAdd }) {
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
      <button className="of-btn of-btn--accent" onClick={onAdd}>
        <Icon.Plus size={13} />
        Add first piece
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Add Item Modal

function AddItemModal({ onClose, onAdd, itemCount }) {
  const [name, setName] = React.useState('');
  const [desc, setDesc] = React.useState('');
  const [category, setCategory] = React.useState('top');
  const [color, setColor] = React.useState('clay');
  const [hasImage, setHasImage] = React.useState(false);

  const canSave = name.trim().length > 0 && hasImage;

  const submit = () => {
    if (!canSave) return;
    onAdd({
      id: 'i' + Date.now(),
      name: name.trim(),
      category, color,
      added: 'Today',
      desc: desc.trim(),
    });
    onClose();
  };

  return (
    <div className="of-overlay" onClick={onClose}>
      <div className="of-modal" style={{ width: 720 }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="of-row" style={{ justifyContent: 'space-between', padding: '22px 28px', borderBottom: '1px solid var(--hairline)' }}>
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
            <Icon.X size={14} />
          </button>
        </div>

        {/* Body */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 28, padding: 28 }}>
          {/* Upload area */}
          <div>
            <label className="of-label">Photo</label>
            <div
              onClick={() => setHasImage(!hasImage)}
              style={{
                aspectRatio: '3/4',
                borderRadius: 'var(--r-sm)',
                border: hasImage ? '1px solid var(--hairline)' : '1px dashed var(--hairline-strong)',
                background: hasImage ? window.OF_GARMENT_COLORS[color].hex : 'var(--bg)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {hasImage ? (
                <>
                  <div className="of-garment__texture" />
                  <window.GarmentShape cat={category} dark={['ink','black','forest','charcoal','denim'].includes(color)} />
                  <div style={{ position: 'absolute', bottom: 10, left: 10, right: 10, display: 'flex', justifyContent: 'space-between' }}>
                    <div className="of-garment__label">photo.jpg · 2.4mb</div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ color: 'var(--muted)', marginBottom: 10 }}>
                    <Icon.Upload size={22} />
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
            <div className="of-hint" style={{ marginTop: 8 }}>
              JPG or PNG · max 10MB
            </div>
          </div>

          {/* Form */}
          <div className="of-col of-gap-4">
            <div>
              <label className="of-label">Name</label>
              <input className="of-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Linen overshirt" autoFocus />
            </div>
            <div>
              <label className="of-label">Description</label>
              <textarea className="of-textarea" rows={3} value={desc} onChange={e => setDesc(e.target.value)}
                placeholder="Fabric, fit, occasion. Anything you'd want to remember." />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label className="of-label">Category</label>
                <CustomSelect
                  value={category}
                  onChange={setCategory}
                  options={window.OF_CATEGORIES.map(c => ({ value: c.id, label: c.label }))}
                />
              </div>
              <div>
                <label className="of-label">Color</label>
                <CustomSelect
                  value={color}
                  onChange={setColor}
                  swatch
                  options={Object.entries(window.OF_GARMENT_COLORS).map(([id, c]) => ({ value: id, label: c.name, dot: c.dot }))}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="of-row" style={{ justifyContent: 'space-between', padding: '16px 28px', borderTop: '1px solid var(--hairline)', background: 'var(--bg)' }}>
          <div className="of-hint">
            {MAX_ITEMS - itemCount} {MAX_ITEMS - itemCount === 1 ? 'slot' : 'slots'} remaining
          </div>
          <div className="of-row of-gap-2">
            <button className="of-btn of-btn--ghost" onClick={onClose}>Cancel</button>
            <button className="of-btn of-btn--primary" onClick={submit} disabled={!canSave}>
              Add to wardrobe
              <Icon.Arrow size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomSelect({ value, onChange, options, swatch }) {
  const [open, setOpen] = React.useState(false);
  const current = options.find(o => o.value === value);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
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
        <Icon.Chevron size={12} />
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
              onClick={() => { onChange(o.value); setOpen(false); }}
              style={{
                padding: '8px 10px',
                borderRadius: 6,
                cursor: 'pointer',
                fontSize: 13,
                display: 'flex', alignItems: 'center', gap: 8,
                background: o.value === value ? 'var(--bg)' : 'transparent',
              }}
              onMouseEnter={(e) => { if (o.value !== value) e.currentTarget.style.background = 'var(--bg)'; }}
              onMouseLeave={(e) => { if (o.value !== value) e.currentTarget.style.background = 'transparent'; }}
            >
              {swatch && o.dot && <span className="of-color-dot" style={{ background: o.dot }} />}
              <span style={{ flex: 1 }}>{o.label}</span>
              {o.value === value && <Icon.Check size={12} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { WardrobePage, AddItemModal, CustomSelect });
