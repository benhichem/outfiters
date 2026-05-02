# Contract 4 — My Outfits Page

**Depends on: Contract 1 complete.**
**Can run in parallel with: Contracts 2 and 3.**

## Objective

Build the My Outfits page showing all saved outfits as cards. Clicking a card opens a detail modal with items stacked vertically and a color palette grid.

---

## Source Design

`claudeDesign/outfits.jsx`

---

## Files to Create

```
app/(protected)/outfits/page.tsx
components/outfits/outfit-card.tsx
components/outfits/new-outfit-tile.tsx
components/outfits/outfit-detail-modal.tsx
```

Note: `actions/outfits.ts` (`getOutfits`, `deleteOutfit`) is created by Contract 3. If Contract 3 runs in parallel, this agent should create `actions/outfits.ts` with just `getOutfits` and `deleteOutfit`, and leave `saveOutfit` / `updateOutfit` for Contract 3 to add.

---

## Steps

### 1. My Outfits page — `app/(protected)/outfits/page.tsx`

Server component:
- Fetch outfits via `getOutfits` (with joined items + clothing_items)
- Pass to `<OutfitsClient outfits={outfits} />`

Client component (`components/outfits/outfits-client.tsx`):
- State: `selectedOutfit: Outfit | null` (for modal)
- Header: "My Outfits" (serif), count badge `{outfits.length} / 3 saved`, "New outfit" button → `/builder`
- Responsive grid: `auto-fill 260px` columns
- Renders `<OutfitCard />` for each outfit
- Renders `<NewOutfitTile />` if `outfits.length < 3`
- Empty state if no outfits: prompt with link to `/builder`
- Renders `<OutfitDetailModal />` when `selectedOutfit` is set

---

### 2. Outfit card — `components/outfits/outfit-card.tsx`

Port `OutfitCard` from `claudeDesign/outfits.jsx`:
- Mini 5-slot preview grid (tiny `<Garment />` swatch per slot, grayed out if empty)
- Outfit name
- Piece count: `{filledSlots} pieces`
- On click: sets `selectedOutfit` to open detail modal
- On hover: shows Edit button (→ `/builder?edit={id}`) and Delete button
- Delete: calls `deleteOutfit` action with confirmation

---

### 3. New outfit tile — `components/outfits/new-outfit-tile.tsx`

Port `NewOutfitTile` from `claudeDesign/outfits.jsx`:
- Dashed border card
- "+" icon + "New outfit" label
- On click: navigate to `/builder`
- Only rendered when outfit count < 3

---

### 4. Outfit detail modal — `components/outfits/outfit-detail-modal.tsx`

Port `OutfitDetailModal` from `claudeDesign/outfits.jsx`:

**Header**: outfit name (serif, large)

**Items stack** (vertical list):
- One row per filled slot, in order: Outerwear → Top → Bottom → Shoes → Accessories
- Each row: item thumbnail (48×48, rounded) + item name + category label tag
- Empty slots are omitted

**Color palette grid** (bottom section):
- Label: "Colors"
- One square per item in outfit
- Square background: `GARMENT_COLORS[item.color].hex`
- Square size: 28×28, rounded corners, subtle border
- Tooltip or label on hover showing color name

**Footer actions**:
- "Edit outfit" button → navigate to `/builder?edit={outfit.id}`, close modal
- "Delete" button → call `deleteOutfit`, close modal, remove from list

**Modal behavior**:
- Backdrop click closes modal
- Animation: fade-in overlay + rise-up modal (reuse `.of-overlay` and `.of-modal` CSS classes from globals.css)

---

## Business Rules

- "New outfit" tile only shown when outfit count < 3
- Empty slots are not rendered in the detail modal item stack
- Delete is irreversible — no undo needed for MVP

---

## Deliverable

- My Outfits grid shows all saved outfits as cards
- Clicking a card opens detail modal with vertical item stack + color palette
- Edit navigates to builder with pre-filled slots
- Delete removes outfit from grid
- New outfit tile visible when under 3-outfit limit
