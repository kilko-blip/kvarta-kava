import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MapPin, Phone, Clock, AtSign, Navigation, ExternalLink } from 'lucide-react'
import { site, phoneHref, routeUrl, mapOpenUrl, mapEmbedUrl, handle } from '../data/site'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

export function Location() {
  const [activeId, setActiveId] = useState(site.places[0].id)
  const active = site.places.find((p) => p.id === activeId) ?? site.places[0]

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="scroll-mt-16 bg-milk py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionTitle
          id="contacts-title"
          eyebrow="Контакти"
          title="Чекаємо на тебе!"
          text="Дві точки на вулиці Шевченка в Дунаївцях. Заходь на каву, бери напій із собою або зустрічайся з друзями."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <div className="flex flex-col gap-4">
            {site.places.map((p, i) => {
              const isActive = p.id === activeId
              return (
                <Reveal key={p.id} delay={i * 0.08}>
                  <article
                    className={`rounded-[28px] border bg-white p-6 transition-all duration-300 md:p-7 ${isActive ? 'border-awning shadow-lg shadow-awning/10' : 'border-beige'}`}
                  >
                    <button type="button" onClick={() => setActiveId(p.id)} aria-pressed={isActive} className="block w-full text-left">
                      <h3 className="font-display text-xl font-bold">{p.name}</h3>
                      <p className="mt-1 text-sm font-medium text-forest">{p.tagline}</p>
                    </button>
                    <p className="mt-3 text-[0.97rem] leading-relaxed text-graphite/75">{p.description}</p>
                    <ul className="mt-5 space-y-3 text-[1.02rem]">
                      <li className="flex items-start gap-3">
                        <MapPin size={20} className="mt-0.5 shrink-0 text-awning" aria-hidden="true" />
                        <span>{p.address}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Clock size={20} className="mt-0.5 shrink-0 text-awning" aria-hidden="true" />
                        <span>
                          {p.hours.map((h) => (
                            <span key={h.days} className="block">
                              {h.days}: <strong className="font-semibold">{h.time}</strong>
                            </span>
                          ))}
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Phone size={20} className="mt-0.5 shrink-0 text-awning" aria-hidden="true" />
                        <a href={phoneHref} className="font-semibold text-forest underline decoration-awning decoration-2 underline-offset-4">
                          {site.phone}
                        </a>
                      </li>
                      <li className="flex items-start gap-3">
                        <AtSign size={20} className="mt-0.5 shrink-0 text-awning" aria-hidden="true" />
                        <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline decoration-awning decoration-2 underline-offset-4">
                          {handle(p.instagram)}
                        </a>
                      </li>
                    </ul>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Button href={routeUrl(p)} external full icon={<Navigation size={18} aria-hidden="true" />}>
                        Прокласти маршрут
                      </Button>
                      <Button href={mapOpenUrl(p)} external variant="outline" full icon={<ExternalLink size={18} aria-hidden="true" />}>
                        Google Maps
                      </Button>
                    </div>
                  </article>
                </Reveal>
              )
            })}
            <p className="px-1 text-sm text-graphite/70">
              Ми також у Facebook:{' '}
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline decoration-awning decoration-2 underline-offset-4">
                kvarta.kava
              </a>
            </p>
          </div>

          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[28px] border border-beige bg-beige shadow-sm lg:min-h-[520px]">
              <AnimatePresence mode="wait">
                <motion.iframe
                  key={active.id}
                  title={`${active.name} на карті Google`}
                  src={mapEmbedUrl(active)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 size-full border-0"
                />
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
