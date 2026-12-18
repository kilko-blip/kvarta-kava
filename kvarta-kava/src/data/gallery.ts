import type { GalleryItem } from '../types'

/**
 * ГАЛЕРЕЯ. Щоб замінити ілюстрацію на справжнє фото — покладіть файл у
 * public/images/ і впишіть шлях у `src`, напр. src: '/images/facade.jpg'.
 *
 * ФАСАД: сюди обов’язково ставимо реальну фотографію фасаду KVARTA KAVA
 * (/images/facade.jpg). Доки її немає — показується ілюстрація за описом вивіски.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'facade',
    title: 'Фасад KVARTA KAVA',
    alt: 'Фасад кав’ярні KVARTA KAVA: графітова вивіска з білими об’ємними літерами, бірюзовий козирок, коричневі дерев’яні рами та скляні вітрини',
    scene: 'facade',
    src: undefined,
    layout: 'col-span-2 row-span-2 md:row-span-3',
  },
  {
    id: 'seasonal',
    title: 'Сезонні напої',
    alt: 'Пряний раф, мандариновий пунш і слаш на дерев’яній поверхні',
    scene: 'seasonal',
    src: undefined,
    layout: 'col-span-2 md:row-span-2',
  },
  {
    id: 'cup',
    title: 'Кава із собою',
    alt: 'Паперовий стаканчик KVARTA KAVA з кавою на дерев’яній стійці',
    scene: 'cup',
    src: undefined,
    layout: 'row-span-2 md:row-span-1',
  },
  {
    id: 'pastry',
    title: 'Круасани та випічка',
    alt: 'Круасани та домашня випічка на дерев’яній дошці',
    scene: 'pastry',
    src: undefined,
    layout: '',
  },
  {
    id: 'cappuccino',
    title: 'Приготування капучино',
    alt: 'Бариста наливає молоко у чашку капучино',
    scene: 'cappuccino',
    src: undefined,
    layout: 'md:row-span-2',
  },
  {
    id: 'street',
    title: 'Кава по дорозі',
    alt: 'Людина зі стаканчиком KVARTA KAVA на міській вулиці',
    scene: 'street',
    src: undefined,
    layout: 'col-span-2 md:row-span-2',
  },
  {
    id: 'cold',
    title: 'Холодні напої та чай',
    alt: 'Айс-лате, полуничний cold foam, піна-колада та калиновий чай',
    scene: 'cold',
    src: undefined,
    layout: 'row-span-2',
  },
  {
    id: 'drinks',
    title: 'Молочна кава',
    alt: 'Американо, капучино, лате та флет уайт на дерев’яній поверхні',
    scene: 'drinks',
    src: undefined,
    layout: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'classic',
    title: 'Класична кава',
    alt: 'Еспресо, американо та допіо',
    scene: 'classic',
    src: undefined,
    layout: 'md:col-span-2 md:row-span-2',
  },
]
