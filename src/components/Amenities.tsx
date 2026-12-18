import { Wifi, Laptop, PawPrint, Baby, CreditCard, ParkingCircle, Sun, ShoppingBag } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

const items = [
  { icon: Wifi, title: 'Безкоштовний Wi-Fi', text: 'Підключайся й працюй чи відпочивай онлайн.' },
  { icon: Laptop, title: 'Столи для роботи', text: 'У PROSTIR зручно працювати за ноутбуком.' },
  { icon: PawPrint, title: 'Pet-friendly', text: 'Можна приходити з собаками.' },
  { icon: Baby, title: 'Kids-friendly', text: 'Є дитячі стільчики.' },
  { icon: CreditCard, title: 'Безконтактна оплата', text: 'NFC та банківські картки.' },
  { icon: ParkingCircle, title: 'Парковка поруч', text: 'Безкоштовна вулична парковка.' },
  { icon: Sun, title: 'Літній майданчик', text: 'Каву приємно пити просто неба.' },
  { icon: ShoppingBag, title: 'У залі та з собою', text: 'Власної доставки немає: сідай у залі або бери to-go.' },
]

export function Amenities() {
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-16 bg-milk py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <SectionTitle id="why-title" eyebrow="Зручності" title="Чому обирають нас" text="Простір, де кава об’єднує людей: для паузи, зустрічей і роботи." />
        <ul className="mt-12 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <div className="group h-full rounded-3xl border border-beige bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-graphite/10">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-awning/10 text-awning transition-colors duration-500 group-hover:bg-awning group-hover:text-white">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-graphite/75">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
