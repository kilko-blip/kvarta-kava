import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { CoffeeToGo } from './components/CoffeeToGo'
import { About } from './components/About'
import { Menu } from './components/Menu'
import { SeasonalDrinks } from './components/SeasonalDrinks'
import { Desserts } from './components/Desserts'
import { Gallery } from './components/Gallery'
import { Amenities } from './components/Amenities'
import { Reviews } from './components/Reviews'
import { Location } from './components/Location'
import { Footer } from './components/Footer'
import { MobileBar } from './components/MobileBar'
import type { FilterId } from './types'

export default function App() {
  const [filter, setFilter] = useState<FilterId>('all')
  // Кнопки в інших секціях виставляють потрібну категорію; перехід до #menu робить якір
  const choose = useCallback((f: FilterId) => setFilter(f), [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-graphite shadow-lg transition-transform focus:translate-y-0"
      >
        Перейти до вмісту
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <CoffeeToGo onChoose={choose} />
        <About />
        <Amenities />
        <Menu filter={filter} onFilter={setFilter} />
        <SeasonalDrinks onChoose={choose} />
        <Desserts onChoose={choose} />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <MobileBar onChoose={choose} />
    </MotionConfig>
  )
}
