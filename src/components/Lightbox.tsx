import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../types'
import { Picture } from './art/Picture'
import { useLockScroll } from '../hooks/useLockScroll'

interface Props {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onNavigate: (i: number) => void
}

export default function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const item = items[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  useLockScroll(true)

  const go = (d: number) => onNavigate((index + d + items.length) % items.length)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Перегляд фото: ${item.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex flex-col bg-graphite/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white md:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm font-medium tracking-wide">
          {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Закрити" className="inline-flex size-12 items-center justify-center rounded-full hover:bg-white/10">
          <X aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
        <button
          type="button"
          aria-label="Попереднє фото"
          onClick={(e) => {
            e.stopPropagation()
            go(-1)
          }}
          className="absolute left-2 z-10 hidden size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:inline-flex"
        >
          <ChevronLeft aria-hidden="true" />
        </button>

        <motion.figure
          key={item.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) go(1)
            else if (info.offset.x > 70) go(-1)
          }}
          onClick={(e) => e.stopPropagation()}
          className="m-0 flex max-h-full w-full max-w-5xl flex-col"
        >
          <div className="aspect-[4/3] max-h-[72svh] w-full overflow-hidden rounded-2xl bg-beige shadow-2xl md:aspect-[16/10]">
            <Picture src={item.src} scene={item.scene} alt={item.alt} eager />
          </div>
          <figcaption className="mt-4 text-center text-white">
            <span className="block font-display text-lg font-semibold">{item.title}</span>
            {!item.src && <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-white/60">Ілюстрація</span>}
          </figcaption>
        </motion.figure>

        <button
          type="button"
          aria-label="Наступне фото"
          onClick={(e) => {
            e.stopPropagation()
            go(1)
          }}
          className="absolute right-2 z-10 hidden size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:inline-flex"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 px-4 py-4 md:hidden" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Попереднє фото" onClick={() => go(-1)} className="inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label="Наступне фото" onClick={() => go(1)} className="inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  )
}
