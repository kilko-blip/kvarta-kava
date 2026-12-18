import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ShoppingBag, Coffee, Sparkles, Croissant } from 'lucide-react'
import { Picture } from './art/Picture'
import { Button } from './ui/Button'
import { Reveal, RevealImage } from './ui/Reveal'
import type { FilterId } from '../types'

const points = [
  { icon: Coffee, text: 'Класична та молочна кава' },
  { icon: Sparkles, text: 'Сезонні та авторські напої' },
  { icon: Croissant, text: 'Десерт до кави — теж із собою' },
]

/** Круговий напис-«штамп» */
function Badge() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden="true"
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      className="absolute -right-3 -top-6 z-10 size-28 rounded-full bg-graphite p-1 shadow-xl md:-right-8 md:size-36"
    >
      <svg viewBox="0 0 120 120" className="size-full">
        <defs>
          <path id="badge-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text fontFamily="Unbounded, Onest, sans-serif" fontSize="9.4" fontWeight="700" letterSpacing="2.2" fill="#fff">
          <textPath href="#badge-circle">KVARTA KAVA · COFFEE &amp; GOOD MOMENTS ·</textPath>
        </text>
        <circle cx="60" cy="60" r="26" fill="#188D79" />
        <text x="60" y="58" textAnchor="middle" fontFamily="Unbounded, Onest, sans-serif" fontSize="9" fontWeight="800" fill="#fff">
          TAKE
        </text>
        <text x="60" y="70" textAnchor="middle" fontFamily="Unbounded, Onest, sans-serif" fontSize="9" fontWeight="800" fill="#fff">
          AWAY
        </text>
      </svg>
    </motion.div>
  )
}

export function CoffeeToGo({ onChoose }: { onChoose: (f: FilterId) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yBig = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30])
  const ySmall = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 40])

  return (
    <section id="to-go" aria-labelledby="to-go-title" className="relative scroll-mt-16 overflow-hidden bg-beige py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-awning/10 blur-3xl" aria-hidden="true" />
      <div ref={ref} className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Візуал: на телефоні — зверху */}
        <div className="relative order-first mx-auto w-full max-w-md pb-12 lg:order-last lg:max-w-none lg:pb-16">
          <Badge />
          <motion.div style={{ y: yBig }} className="relative ml-auto w-[88%] lg:w-[78%]">
            <RevealImage className="aspect-[4/5] overflow-hidden rounded-[28px] shadow-2xl shadow-graphite/25">
              <Picture scene="cup" alt="Білий паперовий стаканчик KVARTA KAVA з кавою та круасан на дерев’яній стійці" />
            </RevealImage>
          </motion.div>
          <motion.div style={{ y: ySmall }} className="absolute -bottom-2 left-0 w-[50%] lg:bottom-0 lg:w-[44%]">
            <RevealImage delay={0.2} className="aspect-square overflow-hidden rounded-[24px] border-[6px] border-beige shadow-xl shadow-graphite/25">
              <Picture scene="street" alt="Людина зі стаканчиком KVARTA KAVA на міській вулиці" />
            </RevealImage>
          </motion.div>
        </div>

        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-graphite px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
              <ShoppingBag size={14} aria-hidden="true" /> Take away
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="to-go-title" className="mt-6 text-[clamp(1.9rem,6.4vw,3.4rem)] font-extrabold leading-[1.1] tracking-tight">
              Забирай свою каву <span className="text-forest">із собою</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-5 h-1 w-16 rounded-full bg-awning" aria-hidden="true" />
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-graphite/80">
              Ранкова дорога, прогулянка містом або насичений день — твоя улюблена кава завжди може бути поруч.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {points.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={0.22 + i * 0.07}>
                <li className="flex items-center gap-4 text-base font-medium">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-awning shadow-sm">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  {text}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.45} className="mt-10">
            <Button href="#menu" arrow full onClick={() => onChoose('all')}>
              Обрати улюблену каву
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
