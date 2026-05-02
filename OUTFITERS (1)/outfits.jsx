/* global React, Icon, Garment, Nav */
// OUTFITERS — My Outfits page

function OutfitsPage({ outfits, items, onNav, onSignOut, onEdit, onDelete, onNew, initialDetailId }) {
  const atLimit = outfits.length >= 3;
  const [detail, setDetail] = React.useState(() => initialDetailId ? outfits.find(o => o.id === initialDetailId) : null);

  return (
    <div className="of-app of-col" style={{ height: '100%' }}>
      <Nav page="outfits" onNav={onNav} onSignOut={onSignOut} />

      <div className="of-scroll" style={{ flex: 1, padding: '36px 40px 40px' }}>
        {/* Header */}
        <div className="of-row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
              Saved looks
            </div>
            <h1 className="of-serif" style={{ fontSize: 52, margin: 0, letterSpacing: '-0.02em', lineHeight: 1 }}>
              My Outfits
            </h1>
            <div style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 14 }}>
              <b>{outfits.length}</b> <span style={{ color: 'var(--muted)' }}>/ 3 saved</span>
            </div>
          </div>
          <button
            className={'of-btn ' + (atLimit ? 'of-btn--ghost' : 'of-btn--accent')}
            onClick={onNew}
            disabled={atLimit}
          >
            <Icon.Plus size={13} />
            New outfit
          </button>
        </div>

        {outfits.length === 0 ? (
          <EmptyOutfits onNew={onNew} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: 24,
          }}>
            {outfits.map(o => (
              <OutfitCard key={o.id} outfit={o} items={items} onOpen={() => setDetail(o)} onEdit={onEdit} onDelete={onDelete} />
            ))}
            {!atLimit && (
              <NewOutfitTile onClick={onNew} remaining={3 - outfits.length} />
            )}
          </div>
        )}
      </div>

      {detail && (
        <OutfitDetailModal
          outfit={detail}
          items={items}
          onClose={() => setDetail(null)}
          onEdit={() => { setDetail(null); onEdit(detail); }}
          onDelete={() => { const id = detail.id; setDetail(null); onDelete(id); }}
        />
      )}
    </div>
  );
}

function OutfitCard({ outfit, items, onOpen, onEdit, onDelete }) {
  const [hover, setHover] = React.useState(false);
  const order = ['outerwear', 'top', 'bottom', 'shoes', 'accessory'];
  const present = order.filter(c => outfit.slots[c]).map(c => window.OF_ITEM_BY_ID(items, outfit.slots[c])).filter(Boolean);

  return (
    <div
      className="of-card"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onOpen}
      style={{
        transition: 'all 0.18s',
        transform: hover ? 'translateY(-2px)' : 'none',
        boxShadow: hover ? 'var(--shadow-lift)' : 'var(--shadow-card)',
        cursor: 'pointer',
      }}
    >
      {/* Preview grid */}
      <div style={{
        background: 'var(--bg)',
        padding: 16,
        borderBottom: '1px solid var(--hairline)',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 8,
          minHeight: 120,
        }}>
          {order.map(cat => {
            const item = outfit.slots[cat] ? window.OF_ITEM_BY_ID(items, outfit.slots[cat]) : null;
            if (item) {
              return (
                <div key={cat} style={{ borderRadius: 6, overflow: 'hidden' }}>
                  <Garment item={item} small tall />
                </div>
              );
            }
            return (
              <div key={cat} style={{
                aspectRatio: '3/4',
                borderRadius: 6,
                border: '1px dashed var(--hairline-strong)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent',
              }}>
                <div style={{ fontSize: 8, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted-2)', transform: 'rotate(-90deg)', whiteSpace: 'nowrap' }}>
                  {window.OF_CAT_LABEL(cat)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="of-row" style={{ justifyContent: 'space-between', padding: '16px 20px', alignItems: 'flex-start' }}>
        <div style={{ minWidth: 0 }}>
          <div className="of-serif" style={{ fontSize: 22, letterSpacing: '-0.01em', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {outfit.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.02em' }}>
            {present.length} pieces · saved {outfit.date}
          </div>
        </div>
        <div className="of-row of-gap-2" style={{ opacity: hover ? 1 : 0.5, transition: 'opacity 0.15s' }}>
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(outfit); }}
            style={{
              width: 30, height: 30, borderRadius: 999,
              border: '1px solid var(--hairline)', background: 'var(--paper)',
              cursor: 'pointer', color: 'var(--ink-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            title="Edit"
          >
            <Icon.Edit size={12} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(outfit.id); }}
            style={{
              width: 30, height: 30, borderRadius: 999,
              border: '1px solid var(--hairline)', background: 'var(--paper)',
              cursor: 'pointer', color: 'var(--ink-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            title="Delete"
          >
            <Icon.Trash size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

function NewOutfitTile({ onClick, remaining }) {
  return (
    <button onClick={onClick} style={{
      border: '1px dashed var(--hairline-strong)',
      borderRadius: 'var(--r-md)',
      background: 'transparent',
      cursor: 'pointer',
      minHeight: 240,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 10,
      color: 'var(--muted)',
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
        Compose new outfit
      </div>
      <div className="of-hint">{remaining} slot{remaining !== 1 ? 's' : ''} left</div>
    </button>
  );
}

function EmptyOutfits({ onNew }) {
  return (
    <div style={{ padding: '80px 40px', textAlign: 'center' }}>
      <div className="of-serif" style={{ fontSize: 32, marginBottom: 8 }}>No outfits yet.</div>
      <p style={{ color: 'var(--muted)', maxWidth: 320, marginBottom: 20, marginLeft: 'auto', marginRight: 'auto' }}>
        Head to the Outfit Builder to compose your first look.
      </p>
      <button className="of-btn of-btn--accent" onClick={onNew}>
        <Icon.Plus size={13} />
        Compose first outfit
      </button>
    </div>
  );
}

window.OutfitsPage = OutfitsPage;

// ─────────────────────────────────────────────
// Outfit Detail Modal — click a saved outfit to see it vertically stacked,
// with a color palette summary and edit/delete actions.

function OutfitDetailModal({ outfit, items, onClose, onEdit, onDelete }) {
  const order = ['outerwear', 'top', 'bottom', 'shoes', 'accessory'];
  const rows = order
    .map(cat => ({ cat, item: outfit.slots[cat] ? window.OF_ITEM_BY_ID(items, outfit.slots[cat]) : null }))
    .filter(r => r.item);

  return (
    <div className="of-overlay" onClick={onClose}>
      <div className="of-modal" style={{ width: 460, maxHeight: '92%' }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid var(--hairline)', position: 'relative' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 6 }}>
            Saved outfit · {outfit.date}
          </div>
          <div className="of-serif" style={{ fontSize: 32, letterSpacing: '-0.015em', lineHeight: 1.05, paddingRight: 40 }}>
            {outfit.name}
          </div>
          <button onClick={onClose} style={{
            position: 'absolute', top: 20, right: 20,
            width: 30, height: 30, borderRadius: 999,
            border: '1px solid var(--hairline)', background: 'transparent',
            cursor: 'pointer', color: 'var(--ink-soft)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon.X size={13} />
          </button>
        </div>

        {/* Stacked items */}
        <div className="of-scroll" style={{ padding: '20px 28px', flex: 1, overflowY: 'auto' }}>
          {rows.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>No pieces in this outfit.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {rows.map(({ cat, item }, i) => (
                <div key={cat} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ width: 72, flexShrink: 0 }}>
                    <Garment item={item} small tall />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
                      {window.OF_CAT_LABEL(cat)}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </div>
                    <div className="of-row of-gap-2">
                      <span className="of-tag">
                        <span className="of-color-dot" style={{ background: window.OF_GARMENT_COLORS[item.color].dot }} />
                        {window.OF_GARMENT_COLORS[item.color].name}
                      </span>
                    </div>
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 10, color: 'var(--muted-2)', letterSpacing: '0.08em' }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Palette */}
        <div style={{ padding: '18px 28px', borderTop: '1px solid var(--hairline)', background: 'var(--bg)' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>
            Palette
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {rows.map(({ cat, item }) => {
              const c = window.OF_GARMENT_COLORS[item.color];
              return (
                <div key={cat} title={`${c.name} · ${item.name}`} style={{
                  width: 36, height: 36, borderRadius: 6,
                  background: c.hex,
                  border: '1px solid rgba(26,25,23,0.08)',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)',
                }} />
              );
            })}
            {rows.length === 0 && (
              <div className="of-hint">No colors yet.</div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="of-row" style={{ justifyContent: 'space-between', padding: '14px 22px 16px', borderTop: '1px solid var(--hairline)' }}>
          <button className="of-btn of-btn--text" onClick={onDelete} style={{ color: 'var(--danger)' }}>
            <Icon.Trash size={12} />
            Delete
          </button>
          <div className="of-row of-gap-2">
            <button className="of-btn of-btn--ghost" onClick={onClose}>Close</button>
            <button className="of-btn of-btn--primary" onClick={onEdit}>
              <Icon.Edit size={12} />
              Edit outfit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.OutfitDetailModal = OutfitDetailModal;
