import { menuItems, formatPrice } from '../data/menu'
import { Glyph } from './art/glyphs'
import { Picture } from './art/Picture'
import { Button } from './ui/Button'
import { Reveal, RevealImage } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'
import type { FilterId } from '../types'

export function Desserts({ onChoose }: { onChoose: (f: FilterId) => void }) {
  const items = menuItems.filter((i) => i.category === 'dessert')
  return (
    <section aria-labelledby="desserts-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <RevealImage className="aspect-[4/3] overflow-hidden rounded-[28px] shadow-xl shadow-graphite/15 max-lg:order-last">
          <Picture scene="pastry" alt="Круасани, домашня випічка та пастила на дерев’яній дошці" />
        </RevealImage>

        <div>
          <SectionTitle
            id="desserts-title"
            eyebrow="Десерти та випічка"
            title="Щось солоденьке до кави"
            text="Круасани, домашня випічка, морозиво та пастила — бери до кави на місці або із собою."
          />
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {items.map((item, i) => (
              <li key={item.id}>
                <Reveal delay={i * 0.07} y={16} className="h-full">
                  <div className="flex h-full items-center gap-4 rounded-2xl border border-beige bg-milk p-3 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-awning/40 hover:shadow-md">
                    <span className="size-16 shrink-0 overflow-hidden rounded-xl bg-beige">
                      <Glyph kind={item.glyph} className="size-full" />
                    </span>
                    <span>
                      <span className="block font-bold leading-tight">{item.name}</span>
                      <span className="mt-1 block text-sm text-graphite/70">{formatPrice(item.price)}</span>
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.3} className="mt-9">
            <Button href="#menu" full arrow onClick={() => onChoose('dessert')}>
              Усі десерти в меню
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
