import { menuItems, formatPrice } from '../data/menu'
import { Glyph } from './art/glyphs'
import { Picture } from './art/Picture'
import { Button } from './ui/Button'
import { Reveal, RevealImage } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'
import type { FilterId } from '../types'

export function SeasonalDrinks({ onChoose }: { onChoose: (f: FilterId) => void }) {
  const items = menuItems.filter((i) => i.category === 'seasonal')
  return (
    <section aria-labelledby="seasonal-title" className="relative overflow-hidden bg-graphite py-20 md:py-28">
      <div className="pointer-events-none absolute -right-24 top-0 size-[28rem] rounded-full bg-awning/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle
            id="seasonal-title"
            light
            eyebrow="Сезонні та авторські"
            title="Напої з настроєм"
            text="Пряний раф, мандариновий пунш, слаш і не тільки — те, що гріє, освіжає й робить день трохи яскравішим."
          />
          <ul className="mt-9 divide-y divide-white/10 border-y border-white/10">
            {items.map((item, i) => (
              <li key={item.id}>
                <Reveal delay={i * 0.05} y={14}>
                  <div className="group flex min-h-16 items-center gap-4 py-3 transition-colors hover:bg-white/5">
                    <span className="size-14 shrink-0 overflow-hidden rounded-2xl bg-beige/90">
                      <Glyph kind={item.glyph} className="size-full" />
                    </span>
                    <span className="flex-1 text-lg font-semibold text-white">{item.name}</span>
                    <span className="text-sm font-medium text-white/70">{formatPrice(item.price)}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.2} className="mt-9">
            <Button href="#menu" variant="light" full arrow onClick={() => onChoose('seasonal')}>
              Дивитись у меню
            </Button>
          </Reveal>
        </div>

        <RevealImage className="aspect-[4/3] overflow-hidden rounded-[28px] shadow-2xl shadow-black/40 ring-1 ring-white/10">
          <Picture scene="seasonal" alt="Пряний раф, мандариновий пунш і слаш на дерев’яній стійці" />
        </RevealImage>
      </div>
    </section>
  )
}
