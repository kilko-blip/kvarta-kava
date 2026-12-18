export type CategoryId = 'classic' | 'milk' | 'other' | 'seasonal' | 'dessert'
export type FilterId = 'all' | CategoryId

export type GlyphKind =
  | 'espresso'
  | 'americano'
  | 'doppio'
  | 'cappuccino'
  | 'latte'
  | 'flatwhite'
  | 'cocoa'
  | 'raf'
  | 'filter'
  | 'drip'
  | 'punch'
  | 'slush'
  | 'croissant'
  | 'bakery'
  | 'icecream'
  | 'pastila'
  | 'rafclassic'
  | 'pistachio'
  | 'pear'
  | 'pumpkin'
  | 'icedlatte'
  | 'strawberry'
  | 'colada'
  | 'tea'
  | 'chocolate'

export type SceneKind =
  | 'hero'
  | 'drinks'
  | 'classic'
  | 'cold'
  | 'seasonal'
  | 'cappuccino'
  | 'cup'
  | 'street'
  | 'pastry'
  | 'facade'

export type Price =
  | { kind: 'from'; value: number }
  | { kind: 'range'; min: number; max: number }
  | { kind: 'onRequest' }

export interface MenuItem {
  id: string
  category: CategoryId
  name: string
  price: Price
  /** Ілюстрація-заглушка, поки немає фото */
  glyph: GlyphKind
  /** Шлях до справжнього фото, напр. '/images/menu/espresso.jpg' */
  image?: string
}

export interface GalleryItem {
  id: string
  title: string
  alt: string
  scene: SceneKind
  /** Шлях до справжнього фото у /public/images. Якщо не вказано — показується ілюстрація */
  src?: string
  /** Tailwind-класи розміру плитки в асиметричній сітці */
  layout: string
}
