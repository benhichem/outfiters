/* global React */
// OUTFITERS — shared atoms: icons, garment tile, nav, empty slot

const Icon = {
  Plus: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  X: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  Upload: (p) => (
    <svg width={p.size || 18} height={p.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 16V4M7 9l5-5 5 5M4 18v2a1 1 0 001 1h14a1 1 0 001-1v-2" />
    </svg>
  ),
  Chevron: (p) => (
    <svg width={p.size || 12} height={p.size || 12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  Arrow: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  Check: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12l5 5L20 6" />
    </svg>
  ),
  Search: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  ),
  Trash: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13a1 1 0 001 1h8a1 1 0 001-1l1-13" />
    </svg>
  ),
  Edit: (p) => (
    <svg width={p.size || 14} height={p.size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h4l10-10-4-4L4 16v4zM14 6l4 4" />
    </svg>
  ),
};

// Garment — abstract fabric-textured swatch with a monospace label.
// cat prop lets us draw a hint of the garment shape (a subtle geometric mark).
function Garment({ item, small, tall }) {
  const palette = window.OF_GARMENT_COLORS[item.color] || window.OF_GARMENT_COLORS.bone;
  const dark = ['ink', 'black', 'forest', 'charcoal', 'denim'].includes(item.color);
  return (
    <div className="of-garment" style={{ background: palette.hex, aspectRatio: tall ? '3/4' : '1' }}>
      <div className="of-garment__texture" />
      <GarmentShape cat={item.category} dark={dark} />
      {!small && (
        <div style={{ position: 'absolute', bottom: 8, left: 8 }}>
          <div className="of-garment__label">{item.name}</div>
        </div>
      )}
    </div>
  );
}

// Very subtle geometric silhouette per category — just a tonal mark, not a drawn garment.
function GarmentShape({ cat, dark }) {
  const stroke = dark ? 'rgba(255,255,255,0.18)' : 'rgba(26,25,23,0.12)';
  const fill = dark ? 'rgba(255,255,255,0.04)' : 'rgba(26,25,23,0.04)';
  const common = { stroke, fill, strokeWidth: 1 };
  return (
    <svg viewBox="0 0 100 100" width="62%" height="62%" style={{ position: 'absolute', opacity: 0.85 }}>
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
  );
}

// Empty category slot (used in Outfit Builder)
function SlotEmpty({ label, onClick, tall }) {
  return (
    <button className="of-slot-empty" onClick={onClick}
      style={{
        width: '100%',
        aspectRatio: tall ? '3/4' : '1',
        border: '1px dashed var(--hairline-strong)',
        borderRadius: 'var(--r-sm)',
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 6,
        color: 'var(--muted)',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-soft)'; e.currentTarget.style.color = 'var(--accent)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--hairline-strong)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)'; }}
    >
      <Icon.Plus size={16} />
      <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>{label}</span>
    </button>
  );
}

// Top navigation bar
function Nav({ page, onNav, onSignOut }) {
  const links = [
    { id: 'wardrobe', label: 'Wardrobe' },
    { id: 'builder',  label: 'Outfit Builder' },
    { id: 'outfits',  label: 'My Outfits' },
  ];
  return (
    <div className="of-nav">
      <div className="of-row of-gap-6">
        <div className="of-nav__brand of-serif" onClick={() => onNav('wardrobe')} style={{ cursor: 'pointer' }}>outfiters</div>
      </div>
      <div className="of-nav__links">
        {links.map(l => (
          <div
            key={l.id}
            className={'of-nav__link' + (page === l.id ? ' of-nav__link--active' : '')}
            onClick={() => onNav(l.id)}
          >
            {l.label}
          </div>
        ))}
      </div>
      <div className="of-row of-gap-3">
        <button className="of-btn of-btn--text of-btn--sm" onClick={onSignOut}>Sign out</button>
        <div className="of-nav__user">EM</div>
      </div>
    </div>
  );
}

// Expose
Object.assign(window, { Icon, Garment, GarmentShape, SlotEmpty, Nav });
