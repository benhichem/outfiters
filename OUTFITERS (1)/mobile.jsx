/* global React */
// OUTFITERS — Mobile screen components

const MAuth = ({ onSignIn }) => {
  const [mode, setMode] = React.useState('signup');
  return (
    <div className="m-app" style={{ background: 'var(--paper)' }}>
      <div style={{ flex: 1, padding: '32px 24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--accent)' }} />
          <div className="of-serif" style={{ fontSize: 18 }}>outfiters</div>
        </div>

        <div style={{ marginTop: 56 }}>
          <div className="m-kicker">Est. MMXXVI · Personal wardrobe</div>
          <h1 className="of-serif" style={{ fontSize: 48, lineHeight: 0.98, margin: '6px 0 0', letterSpacing: '-0.02em' }}>
            Dress from<br/>
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>what you own.</em>
          </h1>
          <p style={{ marginTop: 16, fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.5, maxWidth: 300 }}>
            Archive your wardrobe. Compose three outfits. Remember what to wear.
          </p>
        </div>

        {/* Decorative swatches */}
        <div style={{ display: 'flex', gap: 6, margin: '32px 0 24px' }}>
          {['#B96A4A', '#CDB89A', '#7B7A5A', '#3E4A3B', '#E4DCCC'].map((c, i) => (
            <div key={i} style={{ flex: 1, height: 56, background: c, borderRadius: 5, border: '1px solid rgba(0,0,0,0.04)' }} />
          ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <div style={{ display: 'inline-flex', padding: 3, background: 'var(--bg)', border: '1px solid var(--hairline)', borderRadius: 999, marginBottom: 16 }}>
            {['signup', 'signin'].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                padding: '7px 16px', borderRadius: 999, border: 'none',
                background: mode === m ? 'var(--ink)' : 'transparent',
                color: mode === m ? 'var(--paper)' : 'var(--muted)',
                fontSize: 12, fontWeight: 500, fontFamily: 'var(--sans)',
              }}>
                {m === 'signup' ? 'Create account' : 'Sign in'}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {mode === 'signup' && (
              <input className="m-input" placeholder="Your name" defaultValue="Emilia" />
            )}
            <input className="m-input" placeholder="Email" defaultValue="emilia@studio.co" />
            <input className="m-input" type="password" placeholder="Password" defaultValue="••••••••" />
          </div>

          <button className="m-btn-primary" style={{ width: '100%', marginTop: 16 }} onClick={onSignIn}>
            {mode === 'signup' ? 'Create account' : 'Sign in'}
            <window.Icon.Arrow size={13} />
          </button>

          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted-2)', marginTop: 18 }}>
            By continuing you agree to terms & privacy.
          </div>
        </div>
      </div>
    </div>
  );
};

const MTopBar = ({ children, right }) => (
  <div className="m-topbar">
    <div className="m-topbar__brand of-serif">outfiters</div>
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {right}
      <div className="m-topbar__avatar">EM</div>
    </div>
  </div>
);

const MTabBar = ({ page, onNav }) => (
  <div className="m-tabbar">
    <div className={'m-tab' + (page === 'wardrobe' ? ' m-tab--on' : '')} onClick={() => onNav('wardrobe')}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16v13H4zM8 7V4h8v3"/></svg>
      <span>Wardrobe</span>
    </div>
    <div className="m-tab m-tab--accent" onClick={() => onNav('builder')}>
      <window.Icon.Plus size={18} />
    </div>
    <div className={'m-tab' + (page === 'outfits' ? ' m-tab--on' : '')} onClick={() => onNav('outfits')}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>
      <span>Outfits</span>
    </div>
  </div>
);

const MWardrobe = ({ items, onNav, onAdd, addOpen }) => {
  const [filter, setFilter] = React.useState('all');
  const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);

  return (
    <div className="m-app">
      <MTopBar right={
        <button className="m-iconbtn"><window.Icon.Search size={14} /></button>
      } />

      <div className="m-content">
        <div className="m-page-head">
          <div className="m-kicker">Your archive</div>
          <h1 className="m-h1">Wardrobe</h1>
          <div className="m-meter-row">
            <span><b>{items.length}</b> <span style={{ color: 'var(--muted)' }}>/ 20 pieces</span></span>
            <div className="of-meter" style={{ flex: 1 }}>
              <div className="of-meter__fill" style={{ width: `${(items.length / 20) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="m-chips">
          <button className={'m-chip' + (filter === 'all' ? ' m-chip--on' : '')} onClick={() => setFilter('all')}>All <span className="m-chip__count">{items.length}</span></button>
          {window.OF_CATEGORIES.map(c => {
            const n = items.filter(i => i.category === c.id).length;
            return (
              <button key={c.id} className={'m-chip' + (filter === c.id ? ' m-chip--on' : '')} onClick={() => setFilter(c.id)}>
                {c.label} <span className="m-chip__count">{n}</span>
              </button>
            );
          })}
        </div>

        <div className="m-grid">
          {filtered.map(item => {
            const p = window.OF_GARMENT_COLORS[item.color];
            return (
              <div key={item.id} className="m-card">
                <window.Garment item={item} small />
                <div className="m-card__body">
                  <div className="m-card__name">{item.name}</div>
                  <div className="m-card__tags">
                    <span className="m-card__tag">{window.OF_CAT_LABEL(item.category)}</span>
                    <span className="m-card__tag">
                      <span className="of-color-dot" style={{ background: p.dot, width: 7, height: 7 }} />
                      {p.name}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button className="m-fab" onClick={onAdd}><window.Icon.Plus size={18} /></button>
      <MTabBar page="wardrobe" onNav={onNav} />

      {addOpen && <MAddSheet onClose={onAdd} />}
    </div>
  );
};

const MAddSheet = ({ onClose }) => (
  <div className="m-sheet-backdrop" onClick={onClose}>
    <div className="m-sheet" onClick={e => e.stopPropagation()}>
      <div className="m-sheet__handle" />
      <div className="m-sheet__head">
        <div className="m-kicker">New piece · 19 of 20</div>
        <div className="of-serif" style={{ fontSize: 26, letterSpacing: '-0.01em' }}>Add to wardrobe</div>
      </div>
      <div className="m-sheet__body">
        <div style={{ marginBottom: 18 }}>
          <div className="m-label">Photo</div>
          <div style={{
            aspectRatio: '1', borderRadius: 'var(--r-sm)',
            border: '1.5px dashed var(--hairline-strong)',
            background: 'var(--bg)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            color: 'var(--muted)', gap: 6,
          }}>
            <window.Icon.Upload size={20} />
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-soft)' }}>Tap to upload</div>
            <div style={{ fontSize: 11 }}>JPG, PNG · max 10MB</div>
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div className="m-label">Name</div>
          <input className="m-input" placeholder="e.g. Linen overshirt" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <div className="m-label">Description</div>
          <textarea className="m-input" rows={2} placeholder="Fabric, fit, occasion." style={{ resize: 'none', fontFamily: 'var(--sans)' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <div className="m-label">Category</div>
            <div className="m-input" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              Top <window.Icon.Chevron size={11} />
            </div>
          </div>
          <div>
            <div className="m-label">Color</div>
            <div className="m-input" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="of-color-dot" style={{ background: '#A86A46' }} />
              <span style={{ flex: 1 }}>Clay</span>
              <window.Icon.Chevron size={11} />
            </div>
          </div>
        </div>
      </div>
      <div className="m-sheet__foot">
        <button className="m-btn-ghost" onClick={onClose} style={{ flex: '0 0 auto' }}>Cancel</button>
        <button className="m-btn-primary">Add piece</button>
      </div>
    </div>
  </div>
);

const MBuilder = ({ items, onNav, pickerOpen }) => {
  const slots = { top: 'i4', bottom: 'i7', shoes: null, outerwear: 'i12', accessory: null };
  return (
    <div className="m-app">
      <MTopBar />
      <div className="m-content">
        <div className="m-page-head">
          <div className="m-kicker">Compose a look</div>
          <h1 className="m-h1">Builder</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
            <span style={{ fontSize: 12, color: 'var(--ink-soft)' }}>2 / 5 filled</span>
            <div className="of-meter" style={{ flex: 1 }}>
              <div className="of-meter__fill" style={{ width: '40%' }} />
            </div>
          </div>
        </div>

        <div style={{ padding: '0 20px 16px' }}>
          <div className="m-label">Outfit name</div>
          <input className="m-input" defaultValue="Friday dinner" />
        </div>

        <div className="m-slots">
          {[
            { id: 'outerwear', label: 'Outerwear', full: false },
            { id: 'top', label: 'Top', full: false },
            { id: 'bottom', label: 'Bottom', full: false },
            { id: 'shoes', label: 'Shoes', full: false },
            { id: 'accessory', label: 'Accessories', full: true },
          ].map(s => {
            const itemId = slots[s.id];
            const item = itemId ? window.OF_ITEM_BY_ID(items, itemId) : null;
            return (
              <div key={s.id} className={s.full ? 'full' : ''}>
                {item ? (
                  <div style={{ borderRadius: 'var(--r-sm)', overflow: 'hidden' }}>
                    <window.Garment item={item} small tall />
                  </div>
                ) : (
                  <div className="m-slot-empty">
                    <window.Icon.Plus size={14} />
                    <div className="m-slot-empty__label">{s.label}</div>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, padding: '0 2px', gap: 6 }}>
                  <span style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 500 }}>{s.label}</span>
                  {item && <span style={{ fontSize: 11, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ padding: '0 20px 100px' }}>
          <button className="m-btn-primary" style={{ width: '100%' }}>
            Save outfit <window.Icon.Arrow size={12} />
          </button>
        </div>
      </div>

      <MTabBar page="builder" onNav={onNav} />

      {pickerOpen && <MPickerSheet onClose={() => {}} items={items} category="shoes" />}
    </div>
  );
};

const MPickerSheet = ({ onClose, items, category }) => {
  const filtered = items.filter(i => i.category === category);
  return (
    <div className="m-sheet-backdrop">
      <div className="m-sheet" onClick={e => e.stopPropagation()}>
        <div className="m-sheet__handle" />
        <div className="m-sheet__head">
          <div className="m-kicker">Pick a piece</div>
          <div className="of-serif" style={{ fontSize: 26 }}>Choose shoes</div>
        </div>
        <div className="m-sheet__body" style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {filtered.map(item => (
              <div key={item.id} style={{ borderRadius: 'var(--r-sm)', overflow: 'hidden', border: '2px solid transparent' }}>
                <window.Garment item={item} small />
                <div style={{ fontSize: 10, marginTop: 4, padding: '0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MOutfits = ({ outfits, items, onNav, detailOpen }) => (
  <div className="m-app">
    <MTopBar />
    <div className="m-content">
      <div className="m-page-head">
        <div className="m-kicker">Saved looks</div>
        <h1 className="m-h1">My Outfits</h1>
        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--muted)' }}>
          <b style={{ color: 'var(--ink)' }}>{outfits.length}</b> / 3 saved
        </div>
      </div>

      <div className="m-outfit-list">
        {outfits.map(o => {
          const order = ['outerwear', 'top', 'bottom', 'shoes', 'accessory'];
          return (
            <div key={o.id} className="m-card">
              <div style={{ background: 'var(--bg)', padding: 12, borderBottom: '1px solid var(--hairline)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
                  {order.map(cat => {
                    const item = o.slots[cat] ? window.OF_ITEM_BY_ID(items, o.slots[cat]) : null;
                    return item ? (
                      <div key={cat} style={{ borderRadius: 4, overflow: 'hidden' }}>
                        <window.Garment item={item} small tall />
                      </div>
                    ) : (
                      <div key={cat} style={{
                        aspectRatio: '3/4',
                        borderRadius: 4,
                        border: '1px dashed var(--hairline-strong)',
                      }} />
                    );
                  })}
                </div>
              </div>
              <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div className="of-serif" style={{ fontSize: 20, letterSpacing: '-0.01em' }}>{o.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>5 pieces · {o.date}</div>
                </div>
                <div style={{ width: 30, height: 30, borderRadius: 999, border: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-soft)' }}>
                  <window.Icon.Arrow size={12} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    <MTabBar page="outfits" onNav={onNav} />

    {detailOpen && <MDetailSheet outfit={outfits[0]} items={items} />}
  </div>
);

const MDetailSheet = ({ outfit, items }) => {
  const order = ['outerwear', 'top', 'bottom', 'shoes', 'accessory'];
  const rows = order.map(cat => ({ cat, item: outfit.slots[cat] ? window.OF_ITEM_BY_ID(items, outfit.slots[cat]) : null })).filter(r => r.item);
  return (
    <div className="m-sheet-backdrop">
      <div className="m-sheet" onClick={e => e.stopPropagation()} style={{ maxHeight: '92%' }}>
        <div className="m-sheet__handle" />
        <div className="m-sheet__head">
          <div className="m-kicker">Saved · {outfit.date}</div>
          <div className="of-serif" style={{ fontSize: 30, letterSpacing: '-0.015em' }}>{outfit.name}</div>
        </div>
        <div className="m-sheet__body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {rows.map(({ cat, item }, i) => {
              const p = window.OF_GARMENT_COLORS[item.color];
              return (
                <div key={cat} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 56, flexShrink: 0 }}>
                    <window.Garment item={item} small tall />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="m-kicker" style={{ marginBottom: 2 }}>{window.OF_CAT_LABEL(cat)}</div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{item.name}</div>
                    <span className="m-card__tag">
                      <span className="of-color-dot" style={{ background: p.dot, width: 7, height: 7 }} /> {p.name}
                    </span>
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'var(--muted-2)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--hairline)' }}>
            <div className="m-kicker" style={{ marginBottom: 10 }}>Palette</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {rows.map(({ item }, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: 6,
                  background: window.OF_GARMENT_COLORS[item.color].hex,
                  border: '1px solid rgba(26,25,23,0.08)',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)',
                }} />
              ))}
            </div>
          </div>
        </div>
        <div className="m-sheet__foot">
          <button className="m-btn-ghost" style={{ color: 'var(--danger)' }}>
            <window.Icon.Trash size={12} />
          </button>
          <button className="m-btn-primary">
            <window.Icon.Edit size={12} /> Edit outfit
          </button>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { MAuth, MWardrobe, MBuilder, MOutfits, MAddSheet, MPickerSheet, MDetailSheet });
