import { site, phoneHref, handle } from '../data/site'
import { navLinks } from './Navbar'
import { Logo } from './ui/Logo'

export function Footer() {
  return (
    <footer className="bg-graphite pb-28 pt-16 text-white md:pb-10">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1.2fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-xs text-sm uppercase tracking-[0.2em] text-white/70">
              {site.name} — {site.tagline}
            </p>
            <p className="mt-4 max-w-sm text-white/75">Простір, де кава об’єднує людей.</p>
          </div>

          <nav aria-label="Навігація в підвалі">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Розділи</h2>
            <ul className="mt-4 space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-10 items-center text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Контакти</h2>
            <ul className="mt-4 space-y-4 text-white/80">
              {site.places.map((p) => (
                <li key={p.id}>
                  <span className="block font-semibold text-white">{p.name}</span>
                  <span className="block">{p.address}</span>
                  <span className="block text-sm text-white/60">Щодня {p.hours[0].time}</span>
                  <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="text-sm underline decoration-awning decoration-2 underline-offset-4">
                    {handle(p.instagram)}
                  </a>
                </li>
              ))}
              <li>
                <a href={phoneHref} className="underline decoration-awning decoration-2 underline-offset-4">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="underline decoration-awning decoration-2 underline-offset-4">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} KVARTA KAVA. Усі права захищено.</p>
          <p>Ціни у гривнях. «Ціна на касі» — уточнюйте на місці.</p>
        </div>
      </div>
    </footer>
  )
}
