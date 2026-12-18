# KVARTA KAVA — сайт кав’ярні

Стек: React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion (`motion/react`) · Lucide React.

## Запуск

```bash
npm install
npm run dev        # розробка
npm run build      # перевірка типів + збірка у dist/
npm run preview    # перегляд збірки
```

## Що редагувати

| Файл | Що там |
|---|---|
| `src/data/menu.ts` | усі позиції меню та ціни (гривні). Без ціни — `{ kind: 'onRequest' }` → «Ціна на касі» |
| `src/data/site.ts` | адреси, години, телефон, Instagram, Facebook обох точок (KVARTA KAVA та PROSTIR) |
| `src/data/gallery.ts` | кадри галереї. Фото фасаду: покладіть `public/images/facade.jpg` і впишіть `src: '/images/facade.jpg'` |
| `src/components/Hero.tsx` | `HERO_PHOTO` — шлях до фото напоїв для головного екрана |
| `tailwind` у `src/index.css` | палітра бренду (`milk`, `forest`, `graphite`, `awning`, `beige`, `wood`, `latte`) |

## Фото

Поки справжніх фото немає, на їхніх місцях стоять SVG-ілюстрації в палітрі бренду (`src/components/art`).
Щоб замінити ілюстрацію на фото — вкажіть шлях у полі `src` (галерея), `image` (позиція меню) або `HERO_PHOTO` (hero).
Написи на стаканчиках — це текст SVG (KVARTA KAVA), а не растр, тому помилок у написанні немає.
