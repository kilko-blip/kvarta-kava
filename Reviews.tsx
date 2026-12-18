import { Star } from 'lucide-react'
import { Reveal } from './ui/Reveal'

const praise = ['Стабільно смачна кава — одна з найкращих у місті', 'Ввічливий та привітний персонал', 'Свіжа домашня випічка', 'Затишна атмосфера']

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="relative overflow-hidden bg-graphite py-20 md:py-24">
      <div className="pointer-events-none absolute -left-24 bottom-0 size-96 rounded-full bg-awning/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[auto_1fr] lg:gap-20">
        <Reveal>
          <div className="text-center lg:text-left">
            <p className="font-display text-7xl font-extrabold leading-none text-white">
              4,6<span className="text-3xl text-white/60"> / 5</span>
            </p>
            <div className="mt-4 flex justify-center gap-1 text-[#F4C93D] lg:justify-start" role="img" aria-label="Оцінка 4,6 з 5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={24} fill="currentColor" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-3 text-sm text-white/70">Рейтинг на Google Картах</p>
          </div>
        </Reveal>
        <div>
          <Reveal delay={0.08}>
            <h2 id="reviews-title" className="text-[clamp(1.5rem,4.6vw,2.4rem)] font-bold leading-tight text-white">
              Що відзначають гості
            </h2>
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {praise.map((t, i) => (
              <li key={t}>
                <Reveal delay={0.12 + i * 0.06} y={14}>
                  <p className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/90">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-awning" aria-hidden="true" />
                    {t}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
