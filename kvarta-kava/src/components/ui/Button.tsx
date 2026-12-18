import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'outline' | 'light' | 'ghost'

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-white hover:bg-[#2a3a2e] ring-1 ring-white/15 shadow-[0_8px_24px_-8px_rgba(52,70,56,0.6)]',
  outline: 'border-2 border-graphite/80 text-graphite hover:bg-graphite hover:text-white',
  light: 'border-2 border-white/80 text-white hover:bg-white hover:text-graphite',
  ghost: 'text-forest hover:bg-forest/10',
}

interface Props {
  children: ReactNode
  variant?: Variant
  href?: string
  onClick?: () => void
  disabled?: boolean
  arrow?: boolean
  full?: boolean
  external?: boolean
  className?: string
  icon?: ReactNode
}

export function Button({ children, variant = 'primary', href, onClick, disabled, arrow, full, external, className = '', icon }: Props) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-base font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${full ? 'w-full sm:w-auto' : ''} ${className}`
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
  const motionProps = disabled ? {} : { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }

  if (href && !disabled) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...motionProps}
      >
        {inner}
      </motion.a>
    )
  }
  return (
    <motion.button type="button" onClick={onClick} disabled={disabled} aria-disabled={disabled} className={cls} {...motionProps}>
      {inner}
    </motion.button>
  )
}
