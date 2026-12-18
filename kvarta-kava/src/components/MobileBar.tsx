import { motion } from 'motion/react'
import { Coffee, Navigation } from 'lucide-react'
import { mainPlace, routeUrl } from '../data/site'
import type { FilterId } from '../types'

/** Нижня панель швидких дій — лише на телефоні */
export function MobileBar({ onChoose }: { onChoose: (f: FilterId) => void }) {
  const base = 'flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full text-base font-semibold'
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.8, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="pb-safe fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-beige bg-milk/95 px-4 pt-3 backdrop-blur-md md:hidden"
    >
      <a href="#menu" onClick={() => onChoose('all')} className={`${base} bg-forest text-white`}>
        <Coffee size={20} aria-hidden="true" /> Меню
      </a>
      <a
        href={routeUrl(mainPlace)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border-2 border-graphite/80 text-graphite`}
      >
        <Navigation size={20} aria-hidden="true" /> Маршрут
      </a>
    </motion.div>
  )
}
