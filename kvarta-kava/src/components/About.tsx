import { Sunrise, Footprints, Croissant, Users, Leaf, Sparkles } from 'lucide-react'
import { Picture } from './art/Picture'
import { Reveal, RevealImage } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

const moments = [
  { icon: Sunrise, title: 'Ранок', text: 'Почни день з улюбленої кави — просто і без поспіху.' },
  { icon: Footprints, title: 'По дорозі', text: 'Забігай за напоєм дорогою на роботу й бери його із собою.' },
  { icon: Croissant, title: 'До кави', text: 'Обери десерт до кави: круасан, домашню випічку чи щось солоденьке.' },
  { icon: Users, title: 'Із друзями', text: 'Зустрічайтесь за столиком і розмовляйте, поки кава ще тепла.' },
  { icon: Leaf, title: 'Пауза', text: 'Перепочинь від міської метушні за чашкою улюбленої кави.' },
  { icon: Sparkles, title: 'Момент', text: 'Просто насолоджуйся моментом — тут і зараз.' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionTitle
              id="about-title"
              eyebrow="Про KVARTA KAVA"
              title="Кава, яка стає частиною твого дня"
              text="KVARTA KAVA — міська кав’ярня, куди можна зайти на хвилину чи залишитися довше: випити каву на місці, забрати напій із собою або взяти десерт до кави."
            />
            <RevealImage className="mt-10 aspect-[4/3] overflow-hidden rounded-[28px] shadow-xl shadow-graphite/15" delay={0.1}>
              <Picture scene="cappuccino" alt="Бариста наливає молоко в чашку капучино" />
            </RevealImage>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {moments.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-3xl border border-beige bg-milk p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-graphite/10">
                    <span className="absolute right-5 top-4 font-display text-4xl font-extrabold text-beige transition-colors group-hover:text-awning/25" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-awning transition-colors duration-500 group-hover:bg-awning group-hover:text-white">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-[0.97rem] leading-relaxed text-graphite/75">{text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
