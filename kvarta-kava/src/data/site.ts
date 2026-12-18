/**
 * ДАНІ ЗАКЛАДУ — єдине місце для контактів. Джерело: інформація від власника кав’ярні.
 */
export interface Place {
  id: string
  name: string
  tagline: string
  description: string
  /** Адреса для відображення */
  address: string
  /** Рядок для пошуку на Google Maps (з містом) */
  mapQuery: string
  hours: { days: string; time: string }[]
  instagram: string
}

export const site = {
  name: 'KVARTA KAVA',
  tagline: 'COFFEE & GOOD MOMENTS',
  phone: '+38 (096) 965-40-68',
  facebook: 'https://www.facebook.com/kvarta.kava/',
  /**
   * Графік: у джерелі для KVARTA KAVA вказано 07:00–23:00, а на Google Картах — до 22:00.
   * Щоб гості не прийшли до зачиненого, на сайті стоїть 22:00. Змініть тут, коли уточните.
   */
  places: [
    {
      id: 'kvarta',
      name: 'KVARTA KAVA',
      tagline: '«На кругу»',
      description: 'Класична кав’ярня біля кільцевої розв’язки: зручно взяти каву із собою або посидіти в залі.',
      address: 'м. Дунаївці, вул. Шевченка, 107а',
      mapQuery: 'KVARTA KAVA, вул. Шевченка 107а, Дунаївці',
      hours: [{ days: 'Щодня', time: '07:00 – 22:00' }],
      instagram: 'https://www.instagram.com/kvarta_kava/',
    },
    {
      id: 'prostir',
      name: 'PROSTIR',
      tagline: 'Простір, де кава об’єднує людей',
      description: 'Кав’ярня та коворкінг для роботи, зустрічей і подій.',
      address: 'м. Дунаївці, вул. Шевченка, 47',
      mapQuery: 'PROSTIR, вул. Шевченка 47, Дунаївці',
      hours: [{ days: 'Щодня', time: '07:00 – 22:00' }],
      instagram: 'https://www.instagram.com/prosto_prostir/',
    },
  ] satisfies Place[],
}

export const mainPlace = site.places[0]

export const phoneHref = `tel:${site.phone.replace(/[^+\d]/g, '')}`

export const routeUrl = (p: Place) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.mapQuery)}`
export const mapOpenUrl = (p: Place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapQuery)}`
export const mapEmbedUrl = (p: Place) => `https://www.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&output=embed`

export const handle = (url: string) => '@' + url.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/$/, '')
