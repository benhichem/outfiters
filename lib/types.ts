import type { GARMENT_COLORS } from './constants'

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
