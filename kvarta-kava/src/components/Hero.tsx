import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ChevronDown, Coffee, ShoppingBag, Croissant } from 'lucide-react'
import { Picture } from './art/Picture'
import { Button } from './ui/Button'
import { EASE } from './ui/Reveal'

const words = ['Твоя', 'улюблена', 'кава', '—', 'зовсім', 'поруч']

/** Якщо буде реальне фото напоїв — вкажіть шлях, напр. '/images/hero.jpg' */
const HERO_PHOTO: string | undefined = undefined

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-graphite">
      <motion.div
        aria-hidden={HERO_PHOTO ? undefined : true}
        style={{ y }}
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
        className="absolute inset-x-0 -top-[6%] -z-10 h-[112%]"
      >
        <Picture src={HERO_PHOTO} scene="hero" alt="Капучино, лате та флет уайт на дерев’яній поверхні" eager />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite/90 via-graphite/35 to-transparent max-md:from-graphite/70 max-md:via-graphite/60 max-md:to-graphite/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-graphite/60 via-transparent to-graphite/15" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-32 md:px-8 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="mb-5 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/90 sm:text-xs"
        >
          <span className="h-0.5 w-10 rounded-full bg-awning" aria-hidden="true" />
          KVARTA KAVA — COFFEE &amp; GOOD MOMENTS
        </motion.p>

        <h1 id="hero-title" className="max-w-4xl text-[clamp(2.1rem,7.6vw,4.2rem)] font-extrabold leading-[1.08] tracking-tight text-white!">
          <span className="sr-only">Твоя улюблена кава — зовсім поруч</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 + i * 0.09, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl"
        >
          Смачна кава, улюблені десерти та моменти, заради яких хочеться повертатися.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <Button href="#menu" arrow full>
            Переглянути меню
          </Button>
          <Button href="#contacts" variant="light" full>
            Знайти нас
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-10 hidden flex-wrap gap-x-8 gap-y-2 text-sm text-white/85 sm:flex"
        >
          <li className="flex items-center gap-2">
            <Coffee size={16} className="text-awning brightness-150" aria-hidden="true" /> Кава на місці
          </li>
          <li className="flex items-center gap-2">
            <ShoppingBag size={16} className="text-awning brightness-150" aria-hidden="true" /> Напої із собою
          </li>
          <li className="flex items-center gap-2">
            <Croissant size={16} className="text-awning brightness-150" aria-hidden="true" /> Десерти до кави
          </li>
        </motion.ul>
      </div>

      <motion.a
        href="#to-go"
        aria-label="Прокрутити до наступного розділу"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-24 right-6 hidden size-12 items-center justify-center rounded-full border border-white/40 text-white md:flex"
      >
        <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  )
}
