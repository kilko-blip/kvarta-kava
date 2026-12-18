import type { CategoryId, FilterId, MenuItem, Price } from '../types'

/**
 * МЕНЮ KVARTA KAVA — єдине місце для редагування позицій і цін.
 * Ціни у гривнях. Якщо ціни немає — ставимо { kind: 'onRequest' } і на сайті
 * показується «Ціна на касі». Нічого, чого немає у вихідних даних, не додаємо.
 */
export const menuItems: MenuItem[] = [
  // Класична кава
  { id: 'espresso', category: 'classic', name: 'Еспресо', price: { kind: 'from', value: 19 }, glyph: 'espresso' },
  { id: 'americano', category: 'classic', name: 'Американо', price: { kind: 'from', value: 24 }, glyph: 'americano' },
  { id: 'doppio', category: 'classic', name: 'Допіо', price: { kind: 'from', value: 26 }, glyph: 'doppio' },

  // Молочна кава
  { id: 'cappuccino', category: 'milk', name: 'Капучино', price: { kind: 'from', value: 28 }, glyph: 'cappuccino' },
  { id: 'latte', category: 'milk', name: 'Лате', price: { kind: 'range', min: 28, max: 34 }, glyph: 'latte' },
  { id: 'flat-white', category: 'milk', name: 'Флет уайт', price: { kind: 'from', value: 32 }, glyph: 'flatwhite' },

  // Інші напої (холодні, безалкогольні, чай)
  { id: 'cocoa', category: 'other', name: 'Какао', price: { kind: 'from', value: 28 }, glyph: 'cocoa' },
  { id: 'iced-latte', category: 'other', name: 'Айс-лате', price: { kind: 'onRequest' }, glyph: 'icedlatte' },
  { id: 'strawberry-cold-foam', category: 'other', name: 'Полуничний cold foam', price: { kind: 'onRequest' }, glyph: 'strawberry' },
  { id: 'pina-colada', category: 'other', name: 'Безалкогольна піна-колада', price: { kind: 'onRequest' }, glyph: 'colada' },
  { id: 'viburnum-tea', category: 'other', name: 'Авторський чай (калиновий)', price: { kind: 'onRequest' }, glyph: 'tea' },

  // Сезонні та авторські напої — ціна на касі
  { id: 'classic-raf', category: 'seasonal', name: 'Класичний раф', price: { kind: 'onRequest' }, glyph: 'rafclassic' },
  { id: 'spicy-raf', category: 'seasonal', name: 'Пряний раф', price: { kind: 'onRequest' }, glyph: 'raf' },
  { id: 'pistachio-cappuccino', category: 'seasonal', name: 'Фісташкове капучино', price: { kind: 'onRequest' }, glyph: 'pistachio' },
  { id: 'pear-cappuccino', category: 'seasonal', name: 'Капучино-груша', price: { kind: 'onRequest' }, glyph: 'pear' },
  { id: 'pumpkin-latte', category: 'seasonal', name: 'Гарбузове лате', price: { kind: 'onRequest' }, glyph: 'pumpkin' },
  { id: 'filter', category: 'seasonal', name: 'Фільтр', price: { kind: 'onRequest' }, glyph: 'filter' },
  { id: 'drip', category: 'seasonal', name: 'Дріп', price: { kind: 'onRequest' }, glyph: 'drip' },
  { id: 'tangerine-punch', category: 'seasonal', name: 'Мандариновий пунш', price: { kind: 'onRequest' }, glyph: 'punch' },
  { id: 'slush', category: 'seasonal', name: 'Слаш', price: { kind: 'onRequest' }, glyph: 'slush' },

  // Десерти та випічка — ціна на касі
  { id: 'croissants', category: 'dessert', name: 'Круасани', price: { kind: 'onRequest' }, glyph: 'croissant' },
  { id: 'homemade-bakes', category: 'dessert', name: 'Домашня випічка', price: { kind: 'onRequest' }, glyph: 'bakery' },
  { id: 'ice-cream', category: 'dessert', name: 'Морозиво', price: { kind: 'onRequest' }, glyph: 'icecream' },
  { id: 'chocolate', category: 'dessert', name: 'Шоколад', price: { kind: 'onRequest' }, glyph: 'chocolate' },
  { id: 'pastila', category: 'dessert', name: 'Пастила', price: { kind: 'onRequest' }, glyph: 'pastila' },
]

export const categoryLabels: Record<CategoryId, string> = {
  classic: 'Класична кава',
  milk: 'Молочна кава',
  other: 'Інші напої та чай',
  seasonal: 'Сезонні та авторські напої',
  dessert: 'Десерти та випічка',
}

export const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'Усе меню' },
  { id: 'classic', label: 'Класична кава' },
  { id: 'milk', label: 'Молочна кава' },
  { id: 'other', label: 'Інші напої' },
  { id: 'seasonal', label: 'Сезонні напої' },
  { id: 'dessert', label: 'Десерти' },
]

export function formatPrice(price: Price): string {
  switch (price.kind) {
    case 'from':
      return `від ${price.value} грн`
    case 'range':
      return `${price.min}–${price.max} грн`
    default:
      return 'Ціна на касі'
  }
}

export function itemsFor(filter: FilterId): MenuItem[] {
  return filter === 'all' ? menuItems : menuItems.filter((i) => i.category === filter)
}
