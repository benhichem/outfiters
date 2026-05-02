/* global React, Icon, Garment, Nav, SlotEmpty */
// OUTFITERS — Outfit Builder with flat-lay live preview

const MAX_OUTFITS = 3;

const SLOT_ORDER = [
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'top',       label: 'Top' },
  { id: 'bottom',    label: 'Bottom' },
  { id: 'shoes',     label: 'Shoes' },
  { id: 'accessory', label: 'Accessory' },
];

function BuilderPage({ items, outfits, onNav, onSignOut, onSave, pickerCat, setPickerCat, slots, setSlots, outfitName, setOutfitName, editingId, setEditingId }) {
  const atLimit = outfits.length >= MAX_OUTFITS && !editingId;
  const filled = Object.values(slots).filter(Boolean).length;
  const [activeCat, setActiveCat] = React.useState(pickerCat || 'top');
  const [recentlyAdded, setRecentlyAdded] = React.useState(null);

  // Sync pickerCat (used by canvas demo states)
  React.useEffect(() => { if (pickerCat) setActiveCat(pickerCat); }, [pickerCat]);

  const clearAll = () => {
    setSlots({ top: null, bottom: null, shoes: null, outerwear: null, accessory: null });
    setOutfitName('');
    setEditingId(null);
  };

  const pickItem = (id, cat) => {
    setSlots({ ...slots, [cat]: id });
    setRecentlyAdded(cat);
    setTimeout(() => setRecentlyAdded(null), 600);
  };

  const canSave = outfitName.trim().length > 0 && filled >= 2 && !atLimit;
  const filteredItems = items.filter(i => i.category === activeCat);

  return (
    <div className="of-app of-col" style={{ height: '100%' }}>
      <Nav page="builder" onNav={onNav} onSignOut={onSignOut} />

      <div style={{ flex: 1, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 380px' }}>
        {/* Main — wardrobe picker */}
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
          <div className="of-row of-gap-2" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
            {SLOT_ORDER.map(c => {
              const count = items.filter(i => i.category === c.id).length;
              const isFilled = !!slots[c.id];
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    border: '1px solid ' + (activeCat === c.id ? 'var(--ink)' : 'var(--hairline)'),
                    background: activeCat === c.id ? 'var(--ink)' : 'transparent',
                    color: activeCat === c.id ? 'var(--paper)' : 'var(--ink-soft)',
                    fontSize: 12, fontWeight: 500,
                    cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', gap: 7,
                    fontFamily: 'var(--sans)',
                  }}
                >
                  {c.label}
                  <span style={{ fontSize: 10, color: activeCat === c.id ? 'rgba(255,255,255,0.55)' : 'var(--muted-2)' }}>
                    {count}
                  </span>
                  {isFilled && (
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: activeCat === c.id ? '#fff' : 'var(--accent)' }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Wardrobe grid for active category */}
          {filteredItems.length === 0 ? (
            <div style={{ padding: 60, textAlign: 'center', color: 'var(--muted)', background: 'var(--paper)', borderRadius: 'var(--r-md)', border: '1px solid var(--hairline)' }}>
              No {window.OF_CAT_LABEL(activeCat).toLowerCase()} pieces in your wardrobe.
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: 14,
            }}>
              {filteredItems.map(item => {
                const isOn = slots[item.category] === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => pickItem(item.id, item.category)}
                    className="of-card"
                    style={{
                      cursor: 'pointer',
                      borderColor: isOn ? 'var(--accent)' : 'var(--hairline)',
                      boxShadow: isOn ? '0 0 0 2px var(--accent-soft)' : 'var(--shadow-card)',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ position: 'relative' }}>
                      <Garment item={item} small />
                      {isOn && (
                        <div style={{
                          position: 'absolute', top: 8, right: 8,
                          width: 22, height: 22, borderRadius: 999,
                          background: 'var(--accent)', color: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon.Check size={11} />
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '10px 12px 12px' }}>
                      <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 3 }}>
                        {window.OF_GARMENT_COLORS[item.color].name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar — flat-lay live preview */}
        <div style={{ background: 'var(--bg)', borderLeft: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '28px 24px 16px', flex: 1, overflow: 'auto' }}>
            <FlatLayPreview
              slots={slots}
              items={items}
              onClear={(cat) => setSlots({ ...slots, [cat]: null })}
              onPickSlot={(cat) => setActiveCat(cat)}
              outfitName={outfitName}
              setOutfitName={setOutfitName}
              recentlyAdded={recentlyAdded}
              filled={filled}
              activeCat={activeCat}
            />
          </div>

          {/* Footer */}
          <div style={{ padding: 22, borderTop: '1px solid var(--hairline)', background: 'var(--paper)' }}>
            {atLimit && (
              <div style={{
                padding: '10px 12px', borderRadius: 8,
                background: 'var(--accent-soft)', color: 'var(--accent)',
                fontSize: 11, marginBottom: 12, lineHeight: 1.4,
              }}>
                You've saved {MAX_OUTFITS} outfits — the limit. Delete one to make room.
              </div>
            )}
            <button
              className="of-btn of-btn--primary of-btn--lg"
              onClick={onSave}
              disabled={!canSave}
              style={{ width: '100%' }}
            >
              {editingId ? 'Save changes' : (filled < 2 ? `Pick ${2 - filled} more` : 'Save outfit')}
              {canSave && <Icon.Arrow size={12} />}
            </button>
            <div className="of-row" style={{ justifyContent: 'space-between', marginTop: 10 }}>
              <button className="of-btn of-btn--text of-btn--sm" onClick={clearAll}>Clear all</button>
              <span className="of-hint">{outfits.length} / {MAX_OUTFITS} outfits saved</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Flat-lay live preview — moodboard style
function FlatLayPreview({ slots, items, onClear, onPickSlot, outfitName, setOutfitName, recentlyAdded, filled, activeCat }) {
  const palette = SLOT_ORDER
    .map(o => slots[o.id])
    .filter(Boolean)
    .map(id => window.OF_GARMENT_COLORS[items.find(i => i.id === id).color]);

  return (
    <div style={{
      background: '#F3EDDD',
      borderRadius: 18,
      border: '1px solid #E4DCCC',
      boxShadow: '0 1px 2px rgba(26,25,23,.04), 0 14px 32px rgba(26,25,23,.05)',
      overflow: 'hidden',
    }}>
      {/* Head */}
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid rgba(26,25,23,.06)' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 500, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--accent)', animation: 'lop-pulse 2s ease-in-out infinite' }} />
          Live preview
        </div>
        <input
          value={outfitName}
          onChange={e => setOutfitName(e.target.value)}
          placeholder="Untitled outfit"
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 26, lineHeight: 1.05, letterSpacing: '-0.01em',
            background: 'transparent', border: 'none', outline: 'none',
            width: '100%', color: 'var(--ink)', padding: 0,
            borderBottom: '1px dashed transparent',
          }}
          onFocus={e => e.target.style.borderBottomColor = 'rgba(185,106,74,0.5)'}
          onBlur={e => e.target.style.borderBottomColor = 'transparent'}
        />
        <div style={{ marginTop: 4, fontSize: 11, color: 'var(--muted)' }}>{filled} of 5 pieces</div>
      </div>

      {/* Flat-lay stack */}
      <div style={{ position: 'relative', padding: '22px 28px 16px', minHeight: 380 }}>
        {SLOT_ORDER.map((o, i) => {
          const itemId = slots[o.id];
          const item = itemId ? items.find(it => it.id === itemId) : null;
          const isActive = activeCat === o.id;
          return (
            <FlatLaySlot
              key={o.id}
              slot={o}
              item={item}
              isActive={isActive}
              animated={recentlyAdded === o.id}
              onClick={() => onPickSlot(o.id)}
              onClear={() => onClear(o.id)}
              isFirst={i === 0}
            />
          );
        })}
      </div>

      {/* Palette */}
      <div style={{ padding: '14px 20px 16px', borderTop: '1px solid rgba(26,25,23,.06)', background: 'rgba(247,241,225,0.5)' }}>
        <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8, fontWeight: 500, display: 'flex', justifyContent: 'space-between' }}>
          <span>Palette</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', textTransform: 'none', letterSpacing: '0.06em' }}>{palette.length} hue{palette.length !== 1 ? 's' : ''}</span>
        </div>
        <div style={{ display: 'flex', gap: 5, height: 22 }}>
          {palette.length === 0 ? (
            <>
              {[1,2,3].map(i => (
                <div key={i} style={{ flex: 0.5, borderRadius: 4, border: '1px dashed rgba(26,25,23,0.10)' }} />
              ))}
            </>
          ) : palette.map((c, i) => (
            <div key={i} style={{
              flex: 1, borderRadius: 4, background: c.hex,
              boxShadow: 'inset 0 0 0 1px rgba(26,25,23,0.08), inset 0 0 0 2px rgba(255,255,255,0.18)',
              transition: 'flex .35s cubic-bezier(.2,.7,.3,1), background .25s',
            }} title={c.name} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FlatLaySlot({ slot, item, isActive, animated, onClick, onClear, isFirst }) {
  // Per-slot dimensions and rotation for the flat-lay feel
  const dims = {
    outerwear: { w: 240, h: 140, rot: -1.5, ml: 'auto' },
    top:       { w: 200, h: 110, rot:  1,   ml: 30 },
    bottom:    { w: 170, h: 130, rot: -0.5, ml: 14 },
    shoes:     { w: 140, h: 70,  rot:  2,   ml: 50 },
    accessory: { w: 76,  h: 76,  rot: -4,   abs: true },
  }[slot.id];

  const baseStyle = dims.abs ? {
    position: 'absolute', right: 22, top: 110,
    width: dims.w, height: dims.h, borderRadius: 999,
    transform: `rotate(${dims.rot}deg)`,
  } : {
    width: dims.w, height: dims.h,
    marginTop: isFirst ? 0 : -14,
    marginLeft: dims.ml,
    marginRight: dims.ml === 'auto' ? 'auto' : 0,
    borderRadius: 10,
    transform: `rotate(${dims.rot}deg)`,
  };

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
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase',
          fontWeight: 500, cursor: 'pointer',
          transition: 'all 0.15s',
          overflow: 'hidden',
        }}
      >
        {slot.label}
      </div>
    );
  }

  const c = window.OF_GARMENT_COLORS[item.color];
  const dark = ['ink','black','forest','charcoal','denim'].includes(item.color);

  return (
    <div
      onClick={onClick}
      style={{
        ...baseStyle,
        position: dims.abs ? 'absolute' : 'relative',
        overflow: 'hidden',
        boxShadow: '0 1px 0 rgba(255,255,255,0.5) inset, 0 1px 2px rgba(26,25,23,0.06), 0 6px 14px rgba(26,25,23,0.05)',
        cursor: 'pointer',
        animation: animated ? 'lop-fadein .55s cubic-bezier(.2,.7,.3,1) both' : 'none',
        zIndex: animated ? 10 : 'auto',
      }}
      className="of-flat-slot"
    >
      <div style={{ position: 'absolute', inset: 0, background: c.hex }}>
        <div className="of-garment__texture" />
        <window.GarmentShape cat={item.category} dark={dark} />
      </div>
      <div style={{
        position: 'absolute', bottom: 6, left: 8,
        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
        fontSize: 8, letterSpacing: '0.12em', textTransform: 'uppercase',
        color: dark ? 'rgba(247,245,241,0.85)' : 'rgba(26,25,23,0.55)',
        background: dark ? 'rgba(26,25,23,0.4)' : 'rgba(247,245,241,0.7)',
        backdropFilter: 'blur(4px)',
        padding: '2px 6px', borderRadius: 3,
        whiteSpace: 'nowrap', maxWidth: 'calc(100% - 28px)',
        overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {item.name}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onClear(); }}
        className="of-flat-clear"
        style={{
          position: 'absolute', top: 6, right: 6,
          width: 20, height: 20, borderRadius: 999,
          background: 'rgba(247,245,241,0.92)', border: 'none',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#1A1917',
          boxShadow: '0 1px 3px rgba(26,25,23,0.18)',
          opacity: 0, transition: 'opacity .15s',
        }}
      >
        <Icon.X size={10} />
      </button>
    </div>
  );
}

// Inject keyframes once
if (typeof document !== 'undefined' && !document.getElementById('of-builder-styles')) {
  const s = document.createElement('style');
  s.id = 'of-builder-styles';
  s.textContent = `
    @keyframes lop-pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(185,106,74,0.4); }
      50% { box-shadow: 0 0 0 6px rgba(185,106,74,0); }
    }
    @keyframes lop-fadein {
      from { opacity: 0; transform: translateY(8px) scale(.96); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    .of-flat-slot:hover .of-flat-clear { opacity: 1 !important; }
  `;
  document.head.appendChild(s);
}

window.BuilderPage = BuilderPage;
