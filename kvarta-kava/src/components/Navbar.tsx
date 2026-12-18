import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu as MenuIcon, X, ShoppingBag } from 'lucide-react'
import { Logo } from './ui/Logo'
import { useLockScroll } from '../hooks/useLockScroll'
import { EASE } from './ui/Reveal'

export const navLinks = [
  { href: '#menu', label: 'Меню' },
  { href: '#to-go', label: 'Кава із собою' },
  { href: '#about', label: 'Про нас' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#contacts', label: 'Контакти' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useLockScroll(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? 'bg-milk/90 shadow-[0_1px_0_rgba(37,41,39,0.08)] backdrop-blur-md' : 'bg-transparent'
      } ${open ? 'bg-graphite!' : ''}`}
    >
      <nav aria-label="Головна навігація" className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label="KVARTA KAVA — на початок сторінки" onClick={() => setOpen(false)} className="rounded">
          <Logo size="sm" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-awning after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  solid ? 'text-graphite' : 'text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#to-go"
            className="hidden items-center gap-2 rounded-full bg-awning px-4 py-2 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 sm:inline-flex md:hidden lg:inline-flex"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            Take away
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
            className={`inline-flex size-12 items-center justify-center rounded-full md:hidden ${solid ? 'text-graphite' : 'text-white'} ${open ? 'text-white!' : ''}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'm'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {open ? <X size={26} aria-hidden="true" /> : <MenuIcon size={26} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

    </header>
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ clipPath: 'circle(0% at 92% -32px)' }}
          animate={{ clipPath: 'circle(150% at 92% -32px)' }}
          exit={{ clipPath: 'circle(0% at 92% -32px)' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="fixed inset-x-0 bottom-0 top-16 z-[45] flex flex-col justify-between overflow-y-auto bg-graphite px-6 pb-10 pt-6 md:hidden"
        >
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
            className="flex flex-col"
          >
            {navLinks.map((l, i) => (
              <motion.li
                key={l.href}
                variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.5, ease: EASE }}
                className="border-b border-white/10"
              >
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-16 items-center gap-4 py-3 font-display text-2xl font-semibold text-white">
                  <span className="text-sm font-medium text-awning" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {l.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-10">
            <a
              href="#menu"
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center justify-center rounded-full bg-forest text-lg font-semibold text-white ring-1 ring-white/20"
            >
              Переглянути меню
            </a>
            <p className="mt-5 text-center text-xs uppercase tracking-[0.22em] text-white/60">KVARTA KAVA — COFFEE &amp; GOOD MOMENTS</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  )
}
