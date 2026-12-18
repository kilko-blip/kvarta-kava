import { useRef, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { categoryLabels, filters, formatPrice, itemsFor, menuItems } from '../data/menu'
import { Picture } from './art/Picture'
import { SectionTitle } from './ui/SectionTitle'
import { EASE } from './ui/Reveal'
import type { FilterId, MenuItem } from '../types'

function countFor(id: FilterId) {
  return id === 'all' ? menuItems.length : menuItems.filter((i) => i.category === id).length
}

function PriceTag({ item }: { item: MenuItem }) {
  if (item.price.kind === 'onRequest') {
    return <span className="rounded-full bg-beige px-3 py-1 text-sm font-semibold text-graphite/80">{formatPrice(item.price)}</span>
  }
  return <span className="text-xl font-bold leading-none text-awning">{formatPrice(item.price)}</span>
}

function Card({ item }: { item: MenuItem }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{ duration: 0.45, ease: EASE }}
      className="group"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-beige bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-graphite/10">
        <div className="aspect-[5/4] overflow-hidden bg-beige max-sm:aspect-[4/3]">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
            <Picture src={item.image} glyph={item.glyph} alt={item.name} />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-forest/70">{categoryLabels[item.category]}</p>
          <h3 className="text-lg font-bold leading-snug">{item.name}</h3>
          <div className="mt-auto pt-1">
            <PriceTag item={item} />
          </div>
        </div>
      </article>
    </motion.li>
  )
}

interface Props {
  filter: FilterId
  onFilter: (f: FilterId) => void
}

export function Menu({ filter, onFilter }: Props) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const items = itemsFor(filter)

  const onKey = (e: KeyboardEvent, index: number) => {
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % filters.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + filters.length) % filters.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = filters.length - 1
    else return
    e.preventDefault()
    onFilter(filters[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-16 bg-milk pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionTitle
          id="menu-title"
          eyebrow="Меню"
          title="Обери свій напій"
          text="Ціни вказані у гривнях. Там, де написано «Ціна на касі», вартість уточнюйте на місці."
        />
      </div>

      <div className="sticky top-16 z-30 mt-8 border-y border-beige bg-milk/90 backdrop-blur-md">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div role="tablist" aria-label="Категорії меню" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-3 md:mx-0 md:flex-wrap md:px-0">
            {filters.map((f, i) => {
              const active = f.id === filter
              return (
                <button
                  key={f.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  id={`tab-${f.id}`}
                  aria-selected={active}
                  aria-controls="menu-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onFilter(f.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[0.95rem] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-graphite hover:bg-beige'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-forest"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                  <span className={`relative rounded-full px-2 py-0.5 text-xs ${active ? 'bg-white/20 text-white' : 'bg-beige text-graphite/70'}`}>{countFor(f.id)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-7xl px-5 md:px-8">
        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${filter}`} tabIndex={0} className="rounded-3xl">
          <p className="sr-only" aria-live="polite">
            Показано позицій: {items.length}
          </p>
          <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item) => (
                <Card key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
