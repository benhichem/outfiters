# Contract 2 — Wardrobe Page

**Depends on: Contract 1 complete.**
**Can run in parallel with: Contracts 3 and 4.**

## Objective

Build the wardrobe page where users upload, browse, filter, and delete their clothing items. Max 20 items per user.

---

## Source Design

`claudeDesign/wardrobe.jsx`

---

## Files to Create

```
actions/clothing.ts
app/(protected)/wardrobe/page.tsx
components/wardrobe/item-card.tsx
components/wardrobe/add-item-modal.tsx
```

---

## Steps

### 1. Server actions — `actions/clothing.ts`

**`getItems(userId: string): Promise<ClothingItem[]>`**
- Fetch all rows from `clothing_items` where `user_id = userId`
- Order by `created_at` desc

**`addItem(formData: FormData): Promise<{ error?: string }>`**
- Get session from Supabase server client
- Count existing items — if >= 20 return error
- Upload image file to Supabase Storage at path `{user_id}/{uuid}.{ext}`
- Insert row into `clothing_items` with returned public URL
- Revalidate `/wardrobe`

**`deleteItem(id: string): Promise<void>`**
- Fetch item to get `image_url`
- Delete storage object
- Delete DB row
- Revalidate `/wardrobe`

---

### 2. Wardrobe page — `app/(protected)/wardrobe/page.tsx`

Server component:
- Fetch items via `getItems`
- Pass to client component `<WardrobeClient items={items} />`

Client component (`components/wardrobe/wardrobe-client.tsx`):
- State: `search`, `activeCategory` filter, `showAddModal`
- Header: `{items.length} / 20 pieces`, progress meter (`of-meter`), search input, category filter chips
- Grid: `auto-fill 180px` columns, renders `<ItemCard />` for each filtered item
- "Add item" button: disabled + message when at 20-item cap
- Renders `<AddItemModal />` when open

---

### 3. Item card — `components/wardrobe/item-card.tsx`

Port `ItemCard` from `claudeDesign/wardrobe.jsx`:
- Next.js `<Image>` for clothing photo (fill, object-cover)
- Item name
- Category tag (`.of-tag`) + color dot (`.of-color-dot` with `GARMENT_COLORS[color].dot` as background)
- Delete button appears on hover — calls `deleteItem` action with confirmation

---

### 4. Add item modal — `components/wardrobe/add-item-modal.tsx`

Port `AddItemModal` from `claudeDesign/wardrobe.jsx`:
- Image upload area: click to open file picker, shows preview on selection
- **Name** input (required)
- **Description** textarea — label: "Describe your item" with hint: "Give as much detail as possible — fabric, fit, brand, occasion"
- **Category** select — options from `CATEGORIES` constant
- **Color** select — options from `GARMENT_COLORS` constant, each option shows color swatch dot
- Submit button calls `addItem` server action via `useTransition`
- Shows error message if action returns one
- Closes modal on success

---

## Business Rules

- Max 20 items: enforced in `addItem` action (server) and Add button disabled state (client)
- Image types: JPEG, PNG, WEBP only
- Image max size: 5MB

---

## Deliverable

- User can upload a clothing item with image + metadata → appears in grid
- User can filter by category and search by name
- User can delete an item → removed from grid and storage
- At 20 items, Add button is disabled with a message
