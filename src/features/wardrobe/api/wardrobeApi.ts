import type { NewWardrobeItem, WardrobeItem } from '../types'

const MIN_DELAY_MS = 1000
const MAX_DELAY_MS = 2000
const FAILURE_RATE = 0.1

const placeholder = (label: string) =>
  `https://placehold.co/760x520/e5f3f7/17202a?text=${encodeURIComponent(label)}`

let wardrobeItems: WardrobeItem[] = [
  {
    id: 'coat-001',
    name: 'Тренч для дождливой погоды',
    category: 'Верхняя одежда',
    addedAt: '2026-03-12',
    imageUrl: placeholder('Trench coat'),
  },
  {
    id: 'shoes-002',
    name: 'Белые кеды',
    category: 'Обувь',
    addedAt: '2026-04-03',
    imageUrl: placeholder('White sneakers'),
  },
  {
    id: 'bag-003',
    name: 'Кожаная сумка через плечо',
    category: 'Аксессуары',
    addedAt: '2026-04-28',
    imageUrl: placeholder('Leather bag'),
  },
  {
    id: 'jacket-004',
    name: 'Льняной жакет',
    category: 'Верхняя одежда',
    addedAt: '2026-05-17',
    imageUrl: placeholder('Linen jacket'),
  },
  {
    id: 'scarf-005',
    name: 'Шелковый платок',
    category: 'Аксессуары',
    addedAt: '2026-05-22',
    imageUrl: placeholder('Silk scarf'),
  },
  {
    id: 'boots-006',
    name: 'Высокие ботинки',
    category: 'Обувь',
    addedAt: '2026-06-01',
    imageUrl: placeholder('Tall boots'),
  },
  {
    id: 'hoodie-007',
    name: 'Худи для прогулок',
    category: 'Базовый слой',
    addedAt: '2026-06-14',
    imageUrl: placeholder('Hoodie'),
  },
  {
    id: 'cap-008',
    name: 'Бейсболка',
    category: 'Спорт',
    addedAt: '2026-07-02',
    imageUrl: placeholder('Cap'),
  },
]

const getRandomDelay = () =>
  MIN_DELAY_MS + Math.floor(Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS + 1))

const wait = (delay: number) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, delay)
  })

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.round(Math.random() * 100000)}`
}

export const fallbackImageUrl = placeholder('Wardrobe item')

export const wardrobeApi = {
  async fetchItems() {
    await wait(getRandomDelay())
    return [...wardrobeItems]
  },

  async addItem(item: NewWardrobeItem) {
    await wait(getRandomDelay())

    if (Math.random() < FAILURE_RATE) {
      throw new Error('Не удалось добавить вещь. Попробуйте еще раз.')
    }

    const createdItem: WardrobeItem = {
      ...item,
      id: createId(),
    }

    wardrobeItems = [createdItem, ...wardrobeItems]
    return createdItem
  },

  async deleteItem(id: string) {
    await wait(getRandomDelay())
    wardrobeItems = wardrobeItems.filter((item) => item.id !== id)
    return id
  },
}
