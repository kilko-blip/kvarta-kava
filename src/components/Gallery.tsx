import { lazy, Suspense, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ZoomIn } from 'lucide-react'
import { galleryItems } from '../data/gallery'
import { Picture } from './art/Picture'
import { SectionTitle } from './ui/SectionTitle'
import { EASE } from './ui/Reveal'

const Lightbox = lazy(() => import('./Lightbox'))

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const open = (i: number, el: HTMLElement) => {
    lastTrigger.current = el
    setActive(i)
  }
  const close = () => {
    setActive(null)
    // повертаємо фокус на плитку, з якої відкрили
    setTimeout(() => lastTrigger.current?.focus(), 0)
  }

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-16 bg-beige py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionTitle
          id="gallery-title"
          eyebrow="Галерея"
          title="Атмосфера KVARTA KAVA"
          text="Кава, десерти та напої, які ми готуємо щодня. Натисни на кадр, щоб відкрити його у великому форматі."
        />

        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4 md:gap-4">
          {galleryItems.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              aria-label={`Відкрити фото: ${item.title}`}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -6% 0px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: EASE }}
              className={`group relative overflow-hidden rounded-2xl bg-milk text-left shadow-md shadow-graphite/10 md:rounded-3xl ${item.layout}`}
            >
              <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]">
                <Picture src={item.src} scene={item.scene} alt={item.alt} />
              </div>
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-white md:translate-y-2 md:p-4 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                <span className="text-sm font-semibold leading-tight drop-shadow">{item.title}</span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-graphite">
                  <ZoomIn size={18} aria-hidden="true" />
                </span>
              </span>
            </motion.button>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {active !== null && (
          <Suspense fallback={null}>
            <Lightbox items={galleryItems} index={active} onClose={close} onNavigate={setActive} />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  )
}
