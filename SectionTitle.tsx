import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  light?: boolean
  align?: 'left' | 'center'
  id?: string
}

export function SectionTitle({ eyebrow, title, text, light = false, align = 'left', id }: Props) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${light ? 'text-white/80' : 'text-forest'} ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-0.5 w-8 rounded-full bg-awning" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={id} className={`mt-4 text-[clamp(1.65rem,5.2vw,2.8rem)] font-bold leading-[1.15] tracking-tight ${light ? 'text-white' : ''}`}>
          {title}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-white/80' : 'text-graphite/75'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}
