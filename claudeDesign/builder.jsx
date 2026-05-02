/* global React, Icon, Garment, Nav, SlotEmpty */
// OUTFITERS — Outfit Builder + picker modal

const MAX_OUTFITS = 3;

function BuilderPage({ items, outfits, onNav, onSignOut, onSave, pickerCat, setPickerCat, slots, setSlots, outfitName, setOutfitName, editingId, setEditingId }) {
  const atLimit = outfits.length >= MAX_OUTFITS && !editingId;

  const filled = Object.values(slots).filter(Boolean).length;
  const required = 5;

  const clearAll = () => {
    setSlots({ top: null, bottom: null, shoes: null, outerwear: null, accessory: null });
    setOutfitName('');
    setEditingId(null);
  };

  const canSave = outfitName.trim().length > 0 && filled >= 2 && !atLimit;

  return (
    <div className="of-app of-col" style={{ height: '100%' }}>
      <Nav page="builder" onNav={onNav} onSignOut={onSignOut} />

      <div style={{ flex: 1, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 340px' }}>
        {/* Main canvas */}
        <div className="of-scroll" style={{ padding: '36px 40px 40px' }}>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
              {editingId ? 'Editing outfit' : 'Compose a look'}
            </div>
            <h1 className="of-serif" style={{ fontSize: 52, margin: 0, letterSpacing: '-0.02em', lineHeight: 1 }}>
              Outfit Builder
            </h1>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 10 }}>
              Pick a piece for each slot. Two pieces are enough to save.
            </div>
          </div>

          {/* Slot mannequin */}
          <div style={{
            background: 'var(--paper)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-lg)',
            padding: 28,
            maxWidth: 780,
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 20,
              marginBottom: 20,
            }}>
              <SlotTile label="Outerwear" catId="outerwear" slots={slots} setSlots={setSlots} items={items} setPickerCat={setPickerCat} tall />
              <SlotTile label="Top" catId="top" slots={slots} setSlots={setSlots} items={items} setPickerCat={setPickerCat} tall />
              <SlotTile label="Accessories" catId="accessory" slots={slots} setSlots={setSlots} items={items} setPickerCat={setPickerCat} tall />
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 20,
            }}>
              <SlotTile label="Bottom" catId="bottom" slots={slots} setSlots={setSlots} items={items} setPickerCat={setPickerCat} tall />
              <SlotTile label="Shoes" catId="shoes" slots={slots} setSlots={setSlots} items={items} setPickerCat={setPickerCat} tall />
            </div>
          </div>
        </div>

        {/* Sidebar — outfit meta */}
        <div style={{
          borderLeft: '1px solid var(--hairline)',
          background: 'var(--paper)',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ padding: '36px 28px 24px' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12 }}>
              Details
            </div>
            <label className="of-label">Outfit name</label>
            <input
              className="of-input"
              value={outfitName}
              onChange={e => setOutfitName(e.target.value)}
              placeholder="e.g. Friday dinner"
              style={{ background: 'var(--bg)' }}
            />

            <div style={{ marginTop: 24 }}>
              <div className="of-row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 500 }}>
                  Filled
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' }}>
                  {filled} / {required}
                </div>
              </div>
              <div className="of-meter">
                <div className="of-meter__fill" style={{ width: `${(filled / required) * 100}%` }} />
              </div>
            </div>

            {/* Slot summary list */}
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 2 }}>
              {window.OF_CATEGORIES.map(c => {
                const itemId = slots[c.id];
                const item = itemId ? window.OF_ITEM_BY_ID(items, itemId) : null;
                return (
                  <div key={c.id} className="of-row" style={{
                    justifyContent: 'space-between',
                    padding: '10px 0',
                    borderBottom: '1px solid var(--hairline)',
                  }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>
                      {c.label}
                    </div>
                    <div style={{ fontSize: 12, color: item ? 'var(--ink)' : 'var(--muted-2)', fontStyle: item ? 'normal' : 'italic' }}>
                      {item ? item.name : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ marginTop: 'auto', padding: 28, borderTop: '1px solid var(--hairline)' }}>
            {atLimit && (
              <div style={{
                padding: '10px 12px', borderRadius: 8,
                background: 'var(--accent-soft)', color: 'var(--accent)',
                fontSize: 11, marginBottom: 12, lineHeight: 1.4,
              }}>
                You've saved {MAX_OUTFITS} outfits — the limit. Delete one to make room.
              </div>
            )}
            <div className="of-col of-gap-2">
              <button
                className="of-btn of-btn--primary of-btn--lg"
                onClick={onSave}
                disabled={!canSave}
                style={{ width: '100%' }}
              >
                {editingId ? 'Save changes' : 'Save outfit'}
                <Icon.Arrow size={12} />
              </button>
              <button className="of-btn of-btn--text" onClick={clearAll}>
                Clear all slots
              </button>
            </div>
            <div className="of-hint" style={{ textAlign: 'center', marginTop: 10 }}>
              {outfits.length} / {MAX_OUTFITS} outfits saved
            </div>
          </div>
        </div>
      </div>

      {pickerCat && (
        <PickerModal
          category={pickerCat}
          items={items}
          selected={slots[pickerCat]}
          onClose={() => setPickerCat(null)}
          onPick={(id) => { setSlots({ ...slots, [pickerCat]: id }); setPickerCat(null); }}
          onClear={() => { setSlots({ ...slots, [pickerCat]: null }); setPickerCat(null); }}
        />
      )}
    </div>
  );
}

function SlotTile({ label, catId, slots, setSlots, items, setPickerCat, tall }) {
  const itemId = slots[catId];
  const item = itemId ? window.OF_ITEM_BY_ID(items, itemId) : null;
  const count = items.filter(i => i.category === catId).length;

  if (!item) {
    return (
      <div>
        <SlotEmpty label={label} onClick={() => setPickerCat(catId)} tall={tall} />
        <div className="of-row" style={{ justifyContent: 'space-between', marginTop: 8, padding: '0 2px' }}>
          <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
          <span className="of-hint">{count} available</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onClick={() => setPickerCat(catId)}
        style={{ position: 'relative', cursor: 'pointer', borderRadius: 'var(--r-sm)', overflow: 'hidden' }}
      >
        <Garment item={item} tall={tall} />
        <button
          onClick={(e) => { e.stopPropagation(); setSlots({ ...slots, [catId]: null }); }}
          style={{
            position: 'absolute', top: 8, right: 8,
            width: 26, height: 26, borderRadius: 999,
            border: 'none', background: 'var(--paper)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink-soft)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <Icon.X size={11} />
        </button>
      </div>
      <div className="of-row" style={{ justifyContent: 'space-between', marginTop: 8, padding: '0 2px', gap: 6 }}>
        <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 11, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
      </div>
    </div>
  );
}

// Picker modal — filtered wardrobe grid
function PickerModal({ category, items, selected, onClose, onPick, onClear }) {
  const filtered = items.filter(i => i.category === category);
  const label = window.OF_CAT_LABEL(category);

  return (
    <div className="of-overlay" onClick={onClose}>
      <div className="of-modal" style={{ width: 720 }} onClick={e => e.stopPropagation()}>
        <div className="of-row" style={{ justifyContent: 'space-between', padding: '22px 28px', borderBottom: '1px solid var(--hairline)' }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
              Pick a piece
            </div>
            <div className="of-serif" style={{ fontSize: 22 }}>Choose {label.toLowerCase()}</div>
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

        <div className="of-scroll" style={{ padding: 24, maxHeight: 480 }}>
          {filtered.length === 0 ? (
            <div style={{ padding: 60, textAlign: 'center', color: 'var(--muted)' }}>
              No {label.toLowerCase()} pieces in your wardrobe yet.
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 14,
            }}>
              {filtered.map(item => {
                const isSel = item.id === selected;
                return (
                  <div
                    key={item.id}
                    onClick={() => onPick(item.id)}
                    style={{
                      cursor: 'pointer',
                      borderRadius: 'var(--r-sm)',
                      border: '2px solid ' + (isSel ? 'var(--accent)' : 'transparent'),
                      padding: 4,
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { if (!isSel) e.currentTarget.style.borderColor = 'var(--hairline-strong)'; }}
                    onMouseLeave={e => { if (!isSel) e.currentTarget.style.borderColor = 'transparent'; }}
                  >
                    <Garment item={item} small />
                    <div style={{ fontSize: 11, marginTop: 6, padding: '0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="of-row" style={{ justifyContent: 'space-between', padding: '14px 24px', borderTop: '1px solid var(--hairline)', background: 'var(--bg)' }}>
          <div className="of-hint">
            {filtered.length} {label.toLowerCase()} available
          </div>
          <div className="of-row of-gap-2">
            {selected && <button className="of-btn of-btn--text of-btn--sm" onClick={onClear}>Clear slot</button>}
            <button className="of-btn of-btn--ghost of-btn--sm" onClick={onClose}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.BuilderPage = BuilderPage;
