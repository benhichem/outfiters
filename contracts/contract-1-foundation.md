# Contract 1 — Foundation

**Must complete before Contracts 2, 3, and 4 can start.**

## Objective

Bootstrap the Next.js project, configure the design system, set up Supabase (schema + storage + RLS), and build all shared components and auth pages.

---

## Stack

- Next.js 14+ App Router + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- Fonts: Instrument Serif + Inter (via `next/font/google`)

---

## Steps

### 1. Init project
```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

### 2. Install dependencies
```bash
npm install @supabase/supabase-js @supabase/ssr
npx shadcn@latest init
# theme: neutral, CSS variables: yes
npx shadcn@latest add button input label select textarea dialog badge
```

### 3. Environment
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=<from Supabase MCP — OUTFITERS project>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<from Supabase MCP — OUTFITERS project>
```

### 4. Supabase client files

`lib/supabase/client.ts` — browser client using `createBrowserClient`
`lib/supabase/server.ts` — server client using `createServerClient` with Next.js cookies

### 5. Middleware
`middleware.ts` — refresh session on every request, redirect unauthenticated users to `/login`

### 6. Global styles
Port `claudeDesign/styles.css` → `app/globals.css`:
- Keep all CSS custom properties (`--bg`, `--paper`, `--ink`, `--accent`, `--serif`, `--sans`, etc.)
- Add Tailwind `@tailwind base/components/utilities` directives at top

### 7. Tailwind config
`tailwind.config.ts` — extend theme colors to expose CSS vars:
```ts
colors: {
  base: 'var(--bg)',
  paper: 'var(--paper)',
  ink: 'var(--ink)',
  muted: 'var(--muted)',
  hairline: 'var(--hairline)',
  accent: 'var(--accent)',
}
```

### 8. Constants
`lib/constants.ts` — TypeScript port of `claudeDesign/data.js`:
- `GARMENT_COLORS` — 15 muted tones with `name`, `hex`, `dot`
- `CATEGORIES` — 5 categories with `id` and `label`

### 9. Types
`lib/types.ts`:
```ts
export type Category = 'top' | 'bottom' | 'shoes' | 'outerwear' | 'accessory'
export type Color = keyof typeof GARMENT_COLORS

export interface ClothingItem {
  id: string
  user_id: string
  name: string
  description: string | null
  category: Category
  color: Color
  image_url: string
  created_at: string
}

export interface Outfit {
  id: string
  user_id: string
  name: string
  created_at: string
  items?: OutfitItem[]
}

export interface OutfitItem {
  id: string
  outfit_id: string
  clothing_item_id: string
  category: Category
  clothing_item?: ClothingItem
}
```

### 10. Shared components

`components/icons.tsx` — port all SVG icons from `claudeDesign/components.jsx` (Plus, X, Upload, Chevron, Arrow, Check, Search, Trash, Edit)

`components/garment.tsx` — port `Garment`, `GarmentShape`, `SlotEmpty` from `claudeDesign/components.jsx`

`components/nav.tsx` — port `Nav` from `claudeDesign/components.jsx`:
- Props: `activePage: 'wardrobe' | 'builder' | 'outfits'`
- Links: Wardrobe, Outfit Builder, My Outfits
- User avatar (initials from email)
- Sign out via `supabase.auth.signOut()`

### 11. Auth pages

`app/(auth)/login/page.tsx` — port sign-in panel from `claudeDesign/auth.jsx`:
- Email + password inputs
- Submit calls `supabase.auth.signInWithPassword`
- On success → redirect to `/wardrobe`
- Link to `/signup`

`app/(auth)/signup/page.tsx` — port sign-up panel from `claudeDesign/auth.jsx`:
- Name, email, password inputs
- Submit calls `supabase.auth.signUp`
- On success → redirect to `/wardrobe`
- Link to `/login`

### 12. Layouts and root

`app/(protected)/layout.tsx` — server component, checks session (redirect to `/login` if none), renders `<Nav activePage={...} />` + `{children}`

`app/layout.tsx` — root layout, imports `globals.css`, sets up fonts

`app/page.tsx` — server component, redirect to `/wardrobe` if session exists, else `/login`

### 13. Database migrations (via Supabase MCP)

Run the following SQL on the OUTFITERS project:

```sql
-- clothing_items
CREATE TABLE clothing_items (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid REFERENCES auth.users NOT NULL,
  name         text NOT NULL,
  description  text,
  category     text NOT NULL,
  color        text NOT NULL,
  image_url    text NOT NULL,
  created_at   timestamptz DEFAULT now()
);
ALTER TABLE clothing_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users own their items" ON clothing_items
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- outfits
CREATE TABLE outfits (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid REFERENCES auth.users NOT NULL,
  name         text NOT NULL,
  created_at   timestamptz DEFAULT now()
);
ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users own their outfits" ON outfits
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- outfit_items
CREATE TABLE outfit_items (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  outfit_id         uuid REFERENCES outfits ON DELETE CASCADE NOT NULL,
  clothing_item_id  uuid REFERENCES clothing_items NOT NULL,
  category          text NOT NULL
);
ALTER TABLE outfit_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users own their outfit items" ON outfit_items
  USING (
    outfit_id IN (SELECT id FROM outfits WHERE user_id = auth.uid())
  );
```

Create storage bucket `clothing-images` (private). Add policy: users can only access objects under their `user_id/` prefix.

---

## Deliverable

- `localhost:3000` runs without errors
- Sign up → redirected to `/wardrobe` (empty state)
- Sign out → redirected to `/login`
- All shared types, constants, and components importable by Contracts 2–4
