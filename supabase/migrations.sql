-- Run this SQL in the Supabase SQL editor for the OUTFITERS project.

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

-- Storage: create a private bucket named "clothing-images" in the Supabase dashboard,
-- then add this storage policy:
-- CREATE POLICY "users own their images" ON storage.objects
--   FOR ALL USING (bucket_id = 'clothing-images' AND auth.uid()::text = (storage.foldername(name))[1])
--   WITH CHECK (bucket_id = 'clothing-images' AND auth.uid()::text = (storage.foldername(name))[1]);
