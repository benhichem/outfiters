import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Only account in the database
const USER_ID = 'c1be4d2e-7c51-4b9b-b238-394e8fedb20c'

const ITEMS = [
  {
    name: 'Oversized poplin shirt',
    description: 'Crisp ivory poplin, relaxed boxy fit, button-down collar. Wear tucked or untucked.',
    category: 'top',
    color: 'ivory',
    image_url: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=800&q=80&fit=crop',
  },
  {
    name: 'Merino crewneck',
    description: 'Fine merino wool, charcoal grey, classic crewneck. Lightweight and breathable.',
    category: 'top',
    color: 'charcoal',
    image_url: 'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?w=800&q=80&fit=crop',
  },
  {
    name: 'Striped breton tee',
    description: 'Classic navy and white breton stripes, 100% cotton, slightly cropped.',
    category: 'top',
    color: 'bone',
    image_url: 'https://images.unsplash.com/photo-1621862467443-0f9cc3b947d3?w=800&q=80&fit=crop',
  },
  {
    name: 'Silk camisole',
    description: 'Cream silk-satin camisole, adjustable straps, delicate lace trim at hem.',
    category: 'top',
    color: 'cream',
    image_url: 'https://images.unsplash.com/photo-1563993297290-609c9406efcd?w=800&q=80&fit=crop',
  },
  {
    name: 'Pleated wool trouser',
    description: 'High-waisted olive wool trousers with single pleat and tapered leg.',
    category: 'bottom',
    color: 'olive',
    image_url: 'https://images.unsplash.com/photo-1686485237008-732142b6fcec?w=800&q=80&fit=crop',
  },
  {
    name: 'Raw selvedge jean',
    description: '14oz Japanese selvedge denim, straight leg, deep indigo. Unwashed.',
    category: 'bottom',
    color: 'denim',
    image_url: 'https://plus.unsplash.com/premium_photo-1755422107149-e47860ae16bb?w=800&q=80&fit=crop',
  },
  {
    name: 'Bias midi skirt',
    description: 'Fluid ink-black bias-cut midi skirt, slight stretch, falls below the knee.',
    category: 'bottom',
    color: 'ink',
    image_url: 'https://plus.unsplash.com/premium_photo-1752533866148-920e80a74a2f?w=800&q=80&fit=crop',
  },
  {
    name: 'Carpenter chino',
    description: 'Sand-colored heavyweight cotton chino, utility pocket on thigh, relaxed fit.',
    category: 'bottom',
    color: 'sand',
    image_url: 'https://images.unsplash.com/photo-1630936856598-c2b2cf5a6171?w=800&q=80&fit=crop',
  },
  {
    name: 'Leather penny loafer',
    description: 'Dark ink full-grain leather, classic penny keeper, leather sole. Made in Portugal.',
    category: 'shoes',
    color: 'ink',
    image_url: 'https://images.unsplash.com/photo-1576792741377-eb0f4f6d1a47?w=800&q=80&fit=crop',
  },
  {
    name: 'Suede desert boot',
    description: 'Camel suede Clarks-style desert boot, crepe sole, unlined. Very broken in.',
    category: 'shoes',
    color: 'camel',
    image_url: 'https://images.unsplash.com/photo-1476345692822-c597e09a0331?w=800&q=80&fit=crop',
  },
  {
    name: 'Canvas court sneaker',
    description: 'White canvas low-top court sneaker, rubber cupsole, minimal branding.',
    category: 'shoes',
    color: 'white',
    image_url: 'https://images.unsplash.com/photo-1441035844538-e2ce7dba066b?w=800&q=80&fit=crop',
  },
  {
    name: 'Waxed trench coat',
    description: 'Clay-coloured waxed cotton trench, storm flap, belted. Waterproof.',
    category: 'outerwear',
    color: 'clay',
    image_url: 'https://images.unsplash.com/photo-1560633030-e1625425787b?w=800&q=80&fit=crop',
  },
  {
    name: 'Felted wool blazer',
    description: 'Forest green felted wool single-button blazer, patch pockets, unstructured.',
    category: 'outerwear',
    color: 'forest',
    image_url: 'https://images.unsplash.com/photo-1587003484867-ba695bd4e4ac?w=800&q=80&fit=crop',
  },
  {
    name: 'Shearling-lined jacket',
    description: 'Bone suede outer with shearling lining, zip front, two side pockets.',
    category: 'outerwear',
    color: 'bone',
    image_url: 'https://images.unsplash.com/photo-1675409173121-96fee9f91845?w=800&q=80&fit=crop',
  },
  {
    name: 'Cashmere scarf',
    description: 'Rust cashmere, 200cm long, hand-rolled edges. Very soft grade-A cashmere.',
    category: 'accessory',
    color: 'rust',
    image_url: 'https://images.unsplash.com/photo-1701083266430-c9b2a5ab1353?w=800&q=80&fit=crop',
  },
  {
    name: 'Woven leather belt',
    description: 'Camel woven full-grain leather belt, solid brass buckle, 3.5cm wide.',
    category: 'accessory',
    color: 'camel',
    image_url: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=800&q=80&fit=crop',
  },
  {
    name: 'Acetate sunglasses',
    description: 'Ink-black thick acetate frames, dark grey lenses, slight keyhole bridge.',
    category: 'accessory',
    color: 'ink',
    image_url: 'https://images.unsplash.com/photo-1582142366243-0b6a4aca0d99?w=800&q=80&fit=crop',
  },
  {
    name: 'Structured tote',
    description: 'Clay tan leather structured tote, inside zip pocket, rolled handles.',
    category: 'accessory',
    color: 'clay',
    image_url: 'https://images.unsplash.com/photo-1567744875520-cf9c27fbb53b?w=800&q=80&fit=crop',
  },
]

const OUTFITS = [
  {
    name: 'Sunday market',
    slots: {
      top: 'Striped breton tee',
      bottom: 'Raw selvedge jean',
      shoes: 'Canvas court sneaker',
      outerwear: 'Shearling-lined jacket',
      accessory: 'Cashmere scarf',
    },
  },
  {
    name: 'Studio Monday',
    slots: {
      top: 'Merino crewneck',
      bottom: 'Pleated wool trouser',
      shoes: 'Leather penny loafer',
      outerwear: 'Felted wool blazer',
      accessory: 'Acetate sunglasses',
    },
  },
]

async function seed() {
  console.log('Seeding for user:', USER_ID)

  // Clear existing data (idempotent)
  const { data: existingOutfits } = await supabase
    .from('outfits')
    .select('id')
    .eq('user_id', USER_ID)

  if (existingOutfits?.length) {
    const outfitIds = existingOutfits.map((o) => o.id)
    await supabase.from('outfit_items').delete().in('outfit_id', outfitIds)
    await supabase.from('outfits').delete().eq('user_id', USER_ID)
  }

  await supabase.from('clothing_items').delete().eq('user_id', USER_ID)
  console.log('Cleared existing data')

  // Insert clothing items
  const { data: insertedItems, error: itemsError } = await supabase
    .from('clothing_items')
    .insert(ITEMS.map((item) => ({ ...item, user_id: USER_ID })))
    .select()

  if (itemsError) throw itemsError
  console.log(`Inserted ${insertedItems.length} clothing items`)

  // Insert outfits + outfit_items
  for (const outfit of OUTFITS) {
    const { data: outfitRow, error: outfitError } = await supabase
      .from('outfits')
      .insert({ name: outfit.name, user_id: USER_ID })
      .select()
      .single()

    if (outfitError) throw outfitError

    const slotRows = Object.entries(outfit.slots).map(([category, itemName]) => {
      const item = insertedItems.find((i) => i.name === itemName)
      if (!item) throw new Error(`Item not found: ${itemName}`)
      return { outfit_id: outfitRow.id, clothing_item_id: item.id, category }
    })

    const { error: slotsError } = await supabase.from('outfit_items').insert(slotRows)
    if (slotsError) throw slotsError
    console.log(`Inserted outfit: ${outfit.name}`)
  }

  console.log('\n✓ Seed complete — 18 items, 2 outfits')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
