# OUTFITERS — MVP Implementation Plan

## Context

Building OUTFITERS from scratch inside `/home/panic/Projects/OUTFITERS`. A multi-user wardrobe organizer where users upload clothing item photos, organize them, and build slot-based outfits. The complete UI design already exists in `claudeDesign/` as plain React JSX prototypes — each agent must port those designs into production Next.js + TypeScript components, wired to Supabase for persistence.

AI outfit suggestions and weather integration are **v2 — explicitly out of scope**.

---

## Stack

- **Framework**: Next.js 14+ (App Router) + TypeScript
- **UI**: shadcn/ui + Tailwind CSS (tokens ported from `claudeDesign/styles.css`)
- **Backend**: Supabase (Auth + Postgres + Storage)
- **Design source**: `claudeDesign/` — auth.jsx, wardrobe.jsx, builder.jsx, outfits.jsx, components.jsx, data.js, styles.css

> ⚠️ **Supabase MCP note**: Confirm the Supabase MCP is added to `~/.claude/settings.local.json` with the `OUTFITERS` project connected before Contract 1 runs. The project URL and anon key will be needed for `.env.local`.

---

## Database Schema

```sql
-- clothing_items
id           uuid PRIMARY KEY DEFAULT gen_random_uuid()
user_id      uuid REFERENCES auth.users NOT NULL
name         text NOT NULL
description  text
category     text NOT NULL  -- 'top' | 'bottom' | 'shoes' | 'outerwear' | 'accessory'
color        text NOT NULL  -- key from GARMENT_COLORS constant
image_url    text NOT NULL
created_at   timestamptz DEFAULT now()

-- outfits
id           uuid PRIMARY KEY DEFAULT gen_random_uuid()
user_id      uuid REFERENCES auth.users NOT NULL
name         text NOT NULL
created_at   timestamptz DEFAULT now()

-- outfit_items  (junction — one row per slot)
id           uuid PRIMARY KEY DEFAULT gen_random_uuid()
outfit_id    uuid REFERENCES outfits ON DELETE CASCADE NOT NULL
clothing_item_id uuid REFERENCES clothing_items NOT NULL
category     text NOT NULL  -- the slot this item fills
```

### Storage
- Bucket: `clothing-images` (private, per-user paths: `{user_id}/{filename}`)

### RLS Policies (all tables + bucket)
- Users can SELECT / INSERT / UPDATE / DELETE only their own rows (`user_id = auth.uid()`)

---

## Business Rules

| Rule | Value |
|------|-------|
| Max clothing items per user | 20 |
| Max saved outfits per user | 3 |
| Min slots filled to save outfit | 2 |
| Categories | top, bottom, shoes, outerwear, accessory |
| Colors | 15 muted tones (see `claudeDesign/data.js`) |

---

## Project File Structure

```
/home/panic/Projects/OUTFITERS/
├── app/
│   ├── layout.tsx                  # Root layout (Nav + auth gate)
│   ├── page.tsx                    # Redirect → /wardrobe or /login
│   ├── globals.css                 # Ported from claudeDesign/styles.css
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   └── (protected)/
│       ├── layout.tsx              # Auth-protected layout
│       ├── wardrobe/page.tsx
│       ├── builder/page.tsx
│       └── outfits/page.tsx
├── components/
│   ├── ui/                         # shadcn components
│   ├── nav.tsx                     # from claudeDesign/components.jsx Nav
│   ├── garment.tsx                 # Garment + GarmentShape from components.jsx
│   └── icons.tsx                   # Icon set from components.jsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # createBrowserClient
│   │   └── server.ts               # createServerClient (cookies)
│   ├── constants.ts                # GARMENT_COLORS + CATEGORIES (TS version of data.js)
│   └── types.ts                    # ClothingItem, Outfit, OutfitItem, Category, Color
├── actions/
│   ├── clothing.ts                 # Server actions: addItem, deleteItem, getItems
│   └── outfits.ts                  # Server actions: saveOutfit, deleteOutfit, getOutfits
├── middleware.ts                   # Supabase session refresh + auth redirect
├── .env.local                      # NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Multi-Contract Execution Plan

### Phase 1 — Foundation (run first, blocks all others)

**Contract 1 — Bootstrap + Schema + Auth + Shared**

This agent sets up everything others depend on.

1. `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"` in `/home/panic/Projects/OUTFITERS`
2. Install deps: `@supabase/supabase-js @supabase/ssr`
3. Init shadcn: `npx shadcn@latest init` (neutral theme, CSS variables on)
4. Install shadcn components: `button input label select textarea dialog badge`
5. Create `.env.local` with Supabase URL + anon key (fetch from OUTFITERS project via Supabase MCP)
6. Create `lib/supabase/client.ts` and `lib/supabase/server.ts` using `@supabase/ssr`
7. Create `middleware.ts` — session refresh + redirect unauthenticated users to `/login`
8. Port `claudeDesign/styles.css` → `app/globals.css` — keep all CSS custom properties, add Tailwind directives on top
9. Configure `tailwind.config.ts` to expose CSS token vars as Tailwind colors
10. Create `lib/constants.ts` — TypeScript version of `OF_GARMENT_COLORS` and `OF_CATEGORIES` from `claudeDesign/data.js`
11. Create `lib/types.ts` — `ClothingItem`, `Outfit`, `OutfitItem`, `Category`, `Color` types
12. Create `components/icons.tsx` — port all SVG icons from `claudeDesign/components.jsx`
13. Create `components/garment.tsx` — port `Garment` + `GarmentShape` + `SlotEmpty` from `claudeDesign/components.jsx`
14. Create `components/nav.tsx` — port `Nav` from `claudeDesign/components.jsx`; receives `activePage` prop, sign-out via Supabase client
15. Create `app/(auth)/login/page.tsx` — port from `claudeDesign/auth.jsx` (sign-in form), wire to `supabase.auth.signInWithPassword`
16. Create `app/(auth)/signup/page.tsx` — port from `claudeDesign/auth.jsx` (sign-up form), wire to `supabase.auth.signUp`
17. Create `app/(protected)/layout.tsx` — checks session, renders `<Nav />`, wraps children
18. Create `app/page.tsx` — redirect to `/wardrobe` if session, else `/login`
19. Use Supabase MCP to run SQL migrations: create all 3 tables + RLS policies + storage bucket

**Deliverable**: Running Next.js app with working auth. All shared types, constants, and components available for Contracts 2–4.

---

### Phase 2 — Features (run in parallel after Contract 1 completes)

**Contract 2 — Wardrobe Page**

Source design: `claudeDesign/wardrobe.jsx`

1. Create `actions/clothing.ts`:
   - `getItems(userId)` — fetch all items ordered by `created_at` desc
   - `addItem(formData)` — validate 20-item limit, upload image to Supabase Storage, insert row
   - `deleteItem(id)` — delete storage object + DB row
2. Create `app/(protected)/wardrobe/page.tsx` — server component, fetches items, passes to client
3. Create `components/wardrobe/item-card.tsx` — image (Next.js `<Image>`), name, category tag, color dot, delete on hover
4. Create `components/wardrobe/add-item-modal.tsx`:
   - Image upload area (click to select, preview on select)
   - Name input, description textarea ("Give as much detail as possible")
   - Category select, color select with swatches
   - Submits via `addItem` server action
5. Enforce 20-item cap: disable Add button + show message at limit
6. Client-side search (filter by name) and category chip filter

---

**Contract 3 — Outfit Builder Page**

Source design: `claudeDesign/builder.jsx`

1. Create `actions/outfits.ts`:
   - `getOutfits(userId)` — fetch outfits with outfit_items + joined clothing_items
   - `saveOutfit({ name, slots, userId })` — validate 3-outfit limit + 2-piece minimum, insert outfit + outfit_items
   - `updateOutfit({ id, name, slots })` — delete old outfit_items, re-insert new slots
   - `deleteOutfit(id)` — cascade deletes
2. Create `app/(protected)/builder/page.tsx` — server component, fetches clothing_items; accepts `?edit=outfitId` to pre-fill slots
3. Create `components/builder/slot-grid.tsx` — 5-slot layout (row 1: Outerwear, Top, Accessories; row 2: Bottom, Shoes); each slot shows selected item or `<SlotEmpty />`
4. Create `components/builder/item-picker-modal.tsx` — wardrobe grid filtered by slot's category; click to assign; "Clear slot" option
5. Create `components/builder/builder-sidebar.tsx` — outfit name input, fill progress meter (X / 5 slots), save button (disabled < 2 pieces), 3-outfit limit warning
6. On save → call `saveOutfit`, redirect to `/outfits`

---

**Contract 4 — My Outfits Page**

Source design: `claudeDesign/outfits.jsx`

1. Create `app/(protected)/outfits/page.tsx` — server component, fetches outfits; header with count (X / 3) + "New outfit" → `/builder`; responsive 5-column grid; empty state
2. Create `components/outfits/outfit-card.tsx` — 5-slot mini preview grid, outfit name, piece count, edit + delete on hover
3. Create `components/outfits/new-outfit-tile.tsx` — placeholder shown when under 3-outfit limit
4. Create `components/outfits/outfit-detail-modal.tsx` — opens on card click:
   - Outfit name header
   - Items stacked **vertically**: thumbnail + item name + category label per row
   - Color palette grid at bottom: one colored square per item using `GARMENT_COLORS[item.color].hex`
   - Edit button (→ `/builder?edit={id}`) + Delete button

---

## Design Token Reference

| Tailwind class | CSS var | Value |
|---|---|---|
| `bg-base` | `--bg` | `#F7F5F1` — page background |
| `bg-paper` | `--paper` | `#FBFAF7` — cards, modals |
| `text-ink` | `--ink` | `#1A1917` — primary text |
| `text-muted` | `--muted` | `#8A847A` — labels, hints |
| `border-hairline` | `--hairline` | `#E8E4DC` — borders |
| `accent` | `--accent` | `#B96A4A` — CTA, progress, dots |

Fonts: `Instrument Serif` (serif/display) + `Inter` (UI/sans) via `next/font/google`.

---

## Verification Checklist

- [ ] Auth: sign up → `/wardrobe`; sign out → `/login`; session persists on refresh
- [ ] Wardrobe: upload item → appears in grid; delete → removed from grid + storage; at 20 items Add is disabled
- [ ] Builder: click slot → picker filtered by category; fill 2+ slots + name → save redirects to `/outfits`
- [ ] My Outfits: saved outfit card visible; click → modal with vertical stack + color palette; edit → builder pre-filled; delete → removed
- [ ] RLS: user A's items are invisible to user B
