export const WARDROBE_CATEGORIES = [
  'Верхняя одежда',
  'Обувь',
  'Аксессуары',
  'Базовый слой',
  'Спорт',
] as const

export type WardrobeCategory = (typeof WARDROBE_CATEGORIES)[number]

export type WardrobeItem = {
  id: string
  name: string
  category: WardrobeCategory
  addedAt: string
  imageUrl: string
}

export type NewWardrobeItem = Omit<WardrobeItem, 'id'>
