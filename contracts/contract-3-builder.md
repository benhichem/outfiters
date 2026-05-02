# Contract 3 — Outfit Builder Page

**Depends on: Contract 1 complete.**
**Can run in parallel with: Contracts 2 and 4.**

## Objective

Build the slot-based outfit builder where users pick items from their wardrobe for each category slot, name the outfit, and save it. Max 3 outfits, minimum 2 slots filled to save.

---

## Source Design

`claudeDesign/builder.jsx`

---

## Files to Create

```
actions/outfits.ts
app/(protected)/builder/page.tsx
components/builder/slot-grid.tsx
components/builder/item-picker-modal.tsx
components/builder/builder-sidebar.tsx
```

---

## Steps

### 1. Server actions — `actions/outfits.ts`

**`getOutfits(userId: string): Promise<Outfit[]>`**
- Fetch all outfits where `user_id = userId`
- Join `outfit_items` and `clothing_items` for each outfit
- Order by `created_at` desc

**`saveOutfit({ name, slots, userId }: SaveOutfitInput): Promise<{ error?: string }>`**
- `slots`: `Partial<Record<Category, string>>` — category → clothing_item_id
- Validate: count existing outfits — if >= 3 return error
- Validate: filled slot count >= 2 — else return error
- Insert row into `outfits`
- Insert one row per filled slot into `outfit_items`
- Revalidate `/outfits`

**`updateOutfit({ id, name, slots }: UpdateOutfitInput): Promise<{ error?: string }>`**
- Validate slots >= 2
- Delete all existing `outfit_items` for this outfit
- Re-insert new slots
- Update `outfits.name`
- Revalidate `/outfits`

**`deleteOutfit(id: string): Promise<void>`**
- Delete outfit row (cascade deletes outfit_items)
- Revalidate `/outfits`

---

### 2. Builder page — `app/(protected)/builder/page.tsx`

Server component:
- Fetch user's `clothing_items` (needed for picker)
- If `?edit=outfitId` query param present: fetch that outfit to pre-fill slots
- Pass to `<BuilderClient items={items} prefillOutfit={outfit} />`

Client component:
- State: `slots: Partial<Record<Category, ClothingItem>>`, `outfitName`, `activePickerSlot: Category | null`
- On load with `prefillOutfit`: populate slots from outfit data
- Renders `<SlotGrid />` + `<BuilderSidebar />` + `<ItemPickerModal />` when a slot is active

---

### 3. Slot grid — `components/builder/slot-grid.tsx`

Port layout from `claudeDesign/builder.jsx`:

```
Row 1 (3 slots): Outerwear | Top | Accessories
Row 2 (2 slots): Bottom | Shoes
```

Each slot:
- If filled: shows item image + item name
- If empty: renders `<SlotEmpty />` with category label
- On click: sets `activePickerSlot` to open picker modal

---

### 4. Item picker modal — `components/builder/item-picker-modal.tsx`

Port `PickerModal` from `claudeDesign/builder.jsx`:
- Title: "Choose {categoryLabel}"
- Grid of items filtered to `activePickerSlot` category only
- Each item: image + name, click to assign to slot
- "Clear slot" button if slot is already filled
- Closes on selection or backdrop click

---

### 5. Builder sidebar — `components/builder/builder-sidebar.tsx`

Port sidebar from `claudeDesign/builder.jsx`:
- Outfit name input (required to save)
- Fill progress meter: `{filledCount} / 5 slots`
- Save button:
  - Disabled if fewer than 2 slots filled or name is empty
  - Shows "3 outfit limit reached" message if at cap
  - On click: calls `saveOutfit` or `updateOutfit` (if editing), then redirects to `/outfits`

---

## Business Rules

- Max 3 outfits: enforced in `saveOutfit` action (server) and save button message (client)
- Min 2 slots: enforced in `saveOutfit` action (server) and save button disabled state (client)
- Edit mode via `?edit=outfitId`: pre-fills slots, calls `updateOutfit` instead of `saveOutfit`

---

## Deliverable

- User can click each category slot to open filtered picker
- User can select an item and see it fill the slot
- User can name the outfit and save (redirected to My Outfits)
- Save button disabled until 2+ slots filled and name entered
- Editing an existing outfit pre-fills all slots and updates on save
