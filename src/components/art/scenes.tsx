import type { ReactNode } from 'react'
import type { SceneKind, GlyphKind } from '../../types'
import { C, Defs, useUid, Plant, TakeawayCup, Croissant } from './parts'
import { GlyphShape } from './glyphs'

type SceneProps = { label: string }

function Svg({ vb, label, children }: { vb: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox={vb} className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

function Bokeh({ items, p }: { items: [number, number, number][]; p: string }) {
  return (
    <g>
      {items.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={`url(#${p}glow)`} opacity="0.8" />
      ))}
    </g>
  )
}

/* ---------- ПРИГОТУВАННЯ КАПУЧИНО ---------- */
export function CappuccinoScene({ label }: SceneProps) {
  const p = useUid()
  return (
    <Svg vb="0 0 1200 900" label={label}>
      <Defs p={p} />
      <rect width="1200" height="900" fill="#CDBFA8" />
      <Bokeh p={p} items={[[160, 160, 150], [420, 90, 100], [900, 120, 160], [1100, 300, 110], [60, 420, 90]]} />
      <g filter={`url(#${p}blur)`} opacity="0.6">
        <rect x="60" y="260" width="240" height="320" fill={C.graphite} />
        <circle cx="980" cy="420" r="120" fill="#5F8F6F" />
      </g>
      <rect y="560" width="1200" height="340" fill={`url(#${p}wood)`} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1="0" y1={600 + i * 56} x2="1200" y2={600 + i * 56} stroke={C.woodDark} strokeOpacity="0.3" strokeWidth="3" />
      ))}
      <ellipse cx="560" cy="760" rx="300" ry="46" fill="#000" opacity="0.18" />
      {/* блюдце та чашка */}
      <ellipse cx="560" cy="720" rx="270" ry="62" fill="#fff" stroke="#E4DACA" strokeWidth="3" />
      <ellipse cx="560" cy="712" rx="170" ry="38" fill="#F1EADB" />
      <path d="M720 560 C860 540 860 660 710 665" stroke="#E4DACA" strokeWidth="30" fill="none" strokeLinecap="round" />
      <path d="M720 560 C860 540 860 660 710 665" stroke="#fff" strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d="M380 520 L740 520 Q740 720 650 730 L470 730 Q380 720 380 520Z" fill="#fff" stroke="#E4DACA" strokeWidth="3" />
      <ellipse cx="560" cy="520" rx="180" ry="40" fill="#fff" stroke="#E4DACA" strokeWidth="3" />
      <ellipse cx="560" cy="520" rx="166" ry="33" fill="#7B5338" />
      <path d="M470 520 Q560 490 650 520 Q560 548 470 520Z" fill="#F3E7D3" />
      <path d="M500 520 Q560 505 620 520" stroke="#A67852" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M520 527 Q560 514 600 527" stroke="#A67852" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* глечик */}
      <g transform="translate(860 210) rotate(-38)">
        <path d="M-60 0 L60 0 L48 150 Q46 168 28 168 L-28 168 Q-46 168 -48 150Z" fill="#D5D9D8" />
        <path d="M-60 0 L-48 150 Q-46 168 -28 168 L-14 168 L-34 0Z" fill="#fff" opacity="0.6" />
        <path d="M-60 0 L-96 -18 L-60 16Z" fill="#C3C8C6" />
        <path d="M60 10 C110 10 112 120 52 126" stroke="#B9BEBC" strokeWidth="14" fill="none" strokeLinecap="round" />
        <rect x="-64" y="-8" width="128" height="14" rx="6" fill="#E8ECEB" />
        <rect x="-48" y="74" width="96" height="10" fill={C.awning} opacity="0.9" />
      </g>
      <path d="M740 250 C700 330 620 420 566 508" stroke="#FFFFFF" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M744 252 C706 330 626 420 572 508" stroke="#EADFCB" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
    </Svg>
  )
}

/* ---------- КАВА ІЗ СОБОЮ ---------- */
export function CupScene({ label }: SceneProps) {
  const p = useUid()
  return (
    <Svg vb="0 0 1000 1250" label={label}>
      <Defs p={p} />
      <rect width="1000" height="1250" fill="#D9CCB6" />
      <rect width="1000" height="560" fill="#E9DFCD" />
      <Bokeh p={p} items={[[160, 140, 150], [560, 90, 120], [880, 200, 150], [300, 420, 90], [800, 480, 110]]} />
      <g filter={`url(#${p}blur)`}>
        <rect x="620" y="150" width="300" height="430" fill="#FFFBEF" opacity="0.85" />
        <circle cx="130" cy="520" r="130" fill="#5F8F6F" opacity="0.7" />
        <circle cx="260" cy="560" r="90" fill="#4F8060" opacity="0.7" />
        <rect x="380" y="260" width="220" height="320" rx="10" fill={C.graphite} opacity="0.55" />
      </g>
      <rect y="880" width="1000" height="370" fill={`url(#${p}wood)`} />
      <rect y="880" width="1000" height="10" fill="#fff" opacity="0.12" />
      {Array.from({ length: 5 }, (_, i) => (
        <line key={i} x1="0" y1={940 + i * 70} x2="1000" y2={940 + i * 70} stroke={C.woodDark} strokeOpacity="0.3" strokeWidth="3" />
      ))}
      <TakeawayCup x={470} y={480} s={2.15} />
      <Croissant x={790} y={905} s={1.15} rot={-6} />
    </Svg>
  )
}

/* ---------- КАВА НА ВУЛИЦІ ---------- */
export function StreetScene({ label }: SceneProps) {
  const p = useUid()
  return (
    <Svg vb="0 0 1000 1000" label={label}>
      <Defs p={p} />
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3EEEA" />
          <stop offset="1" stopColor="#F6E8CF" />
        </linearGradient>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${p}sky)`} />
      <g filter={`url(#${p}soft)`}>
        <rect x="-20" y="180" width="260" height="620" fill="#CDBFA8" />
        <rect x="230" y="260" width="220" height="540" fill="#B9C5BC" />
        <rect x="640" y="140" width="200" height="660" fill="#D8CBB5" />
        <rect x="830" y="230" width="220" height="570" fill="#AEB9B1" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1].map((c) => <rect key={`${r}${c}`} x={30 + c * 100} y={230 + r * 130} width="60" height="90" fill="#FFF6DD" opacity="0.7" />),
        )}
        {[0, 1, 2].map((r) =>
          [0, 1].map((c) => <rect key={`b${r}${c}`} x={660 + c * 90} y={190 + r * 140} width="56" height="86" fill="#FFF6DD" opacity="0.6" />),
        )}
      </g>
      <Bokeh p={p} items={[[100, 120, 90], [860, 90, 110], [520, 160, 70]]} />
      <rect y="800" width="1000" height="200" fill="#B7B1A4" />
      <rect y="800" width="1000" height="10" fill="#9E998C" />
      {/* рух */}
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.55">
        <line x1="40" y1="640" x2="170" y2="640" />
        <line x1="70" y1="690" x2="220" y2="690" />
        <line x1="30" y1="740" x2="140" y2="740" />
      </g>
      {/* людина */}
      <path d="M300 1000 L320 620 Q330 530 430 520 L560 520 Q660 530 670 620 L690 1000Z" fill={C.forest} />
      <path d="M430 520 L490 580 L560 520Z" fill="#2a392d" />
      <rect x="446" y="470" width="88" height="70" rx="30" fill="#E3B796" />
      <rect x="420" y="505" width="140" height="38" rx="18" fill={C.awning} />
      <rect x="440" y="520" width="26" height="90" rx="12" fill={C.awning} />
      <circle cx="490" cy="400" r="70" fill="#E8BE9C" />
      <path d="M418 400 Q408 320 490 320 Q580 320 566 410 Q540 360 490 360 Q440 360 418 400Z" fill="#3A2A20" />
      <circle cx="466" cy="406" r="4" fill="#3A2A20" />
      <circle cx="516" cy="406" r="4" fill="#3A2A20" />
      <path d="M472 436 Q491 450 510 436" stroke="#B9735B" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* руки */}
      <line x1="340" y1="600" x2="318" y2="840" stroke="#2a392d" strokeWidth="64" strokeLinecap="round" />
      <line x1="640" y1="610" x2="690" y2="760" stroke={C.forest} strokeWidth="62" strokeLinecap="round" />
      <line x1="690" y1="760" x2="578" y2="672" stroke="#2f4133" strokeWidth="58" strokeLinecap="round" />
      <TakeawayCup x={560} y={560} s={0.62} />
      <ellipse cx="578" cy="676" rx="30" ry="24" fill="#E8BE9C" />
      <rect x="588" y="640" width="30" height="16" rx="8" fill="#E8BE9C" />
    </Svg>
  )
}

/* ---------- ВИПІЧКА ---------- */
export function PastryScene({ label }: SceneProps) {
  const p = useUid()
  return (
    <Svg vb="0 0 1200 900" label={label}>
      <Defs p={p} />
      <rect width="1200" height="900" fill="#E3D6BF" />
      <Bokeh p={p} items={[[150, 120, 130], [700, 70, 100], [1050, 160, 150], [420, 200, 80]]} />
      <g filter={`url(#${p}blur)`} opacity="0.55">
        <circle cx="1040" cy="320" r="110" fill="#5F8F6F" />
        <rect x="100" y="240" width="200" height="260" rx="14" fill={C.graphite} />
      </g>
      <rect y="470" width="1200" height="430" fill={`url(#${p}wood)`} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1="0" y1={520 + i * 70} x2="1200" y2={520 + i * 70} stroke={C.woodDark} strokeOpacity="0.3" strokeWidth="3" />
      ))}
      <ellipse cx="600" cy="780" rx="480" ry="70" fill="#000" opacity="0.16" />
      <rect x="140" y="560" width="920" height="230" rx="36" fill="#C79B6B" />
      <rect x="140" y="550" width="920" height="230" rx="36" fill="#D8B286" />
      <rect x="170" y="570" width="860" height="8" rx="4" fill="#fff" opacity="0.25" />
      <g transform="translate(330 590) scale(2.7)">
        <Croissant x={0} y={0} s={1} />
      </g>
      <g transform="translate(750 410) scale(1.8)">
        <GlyphShape kind="bakery" />
      </g>
      <g transform="translate(480 390) scale(1.5) rotate(-4 100 100)">
        <GlyphShape kind="pastila" />
      </g>
      <g transform="translate(900 270) scale(1.3)">
        <Plant x={100} y={60} s={0.6} pot="#fff" />
      </g>
    </Svg>
  )
}

/* ---------- СЕЗОННІ НАПОЇ ---------- */
export function SeasonalScene({ label }: SceneProps) {
  const p = useUid()
  const drinks: [GlyphKind, number][] = [
    ['raf', 20],
    ['punch', 390],
    ['slush', 760],
  ]
  return (
    <Svg vb="0 0 1200 900" label={label}>
      <Defs p={p} />
      <rect width="1200" height="900" fill="#2E3431" />
      <Bokeh p={p} items={[[200, 140, 160], [620, 80, 140], [1020, 200, 170], [880, 420, 90], [140, 460, 100]]} />
      <rect y="640" width="1200" height="260" fill={`url(#${p}wood)`} />
      <rect y="640" width="1200" height="10" fill="#fff" opacity="0.12" />
      {Array.from({ length: 4 }, (_, i) => (
        <line key={i} x1="0" y1={690 + i * 56} x2="1200" y2={690 + i * 56} stroke={C.woodDark} strokeOpacity="0.35" strokeWidth="3" />
      ))}
      {drinks.map(([k, x]) => (
        <g key={k}>
          <ellipse cx={x + 220} cy={720} rx="150" ry="22" fill="#000" opacity="0.22" />
          <g transform={`translate(${x} 330) scale(2.2)`}>
            <GlyphShape kind={k} />
          </g>
        </g>
      ))}
    </Svg>
  )
}

/* ---------- Сцени з напоями (без інтер'єру): тепле світло, дерев'яна поверхня ---------- */
function DrinkRow({
  label,
  vb = '0 0 1200 900',
  table = 560,
  items,
  dark = false,
  scale = 1.5,
  plant = false,
}: {
  label: string
  vb?: string
  table?: number
  items: [GlyphKind, number][]
  dark?: boolean
  scale?: number
  plant?: boolean
}) {
  const p = useUid()
  const [, , w, h] = vb.split(' ').map(Number)
  const ty = table - 172 * scale + 22
  return (
    <Svg vb={vb} label={label}>
      <Defs p={p} />
      <rect width={w} height={h} fill={dark ? '#2E3431' : '#DCCDB5'} />
      <Bokeh p={p} items={[[w * 0.15, h * 0.15, 150], [w * 0.5, h * 0.07, 120], [w * 0.85, h * 0.2, 160], [w * 0.7, h * 0.4, 90]]} />
      <rect y={table} width={w} height={h - table} fill={`url(#${p}wood)`} />
      <rect y={table} width={w} height="8" fill="#fff" opacity="0.14" />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1="0" y1={table + 50 + i * 58} x2={w} y2={table + 50 + i * 58} stroke={C.woodDark} strokeOpacity="0.3" strokeWidth="3" />
      ))}
      {plant && <Plant x={w * 0.5} y={table - 70} s={0.9} pot={C.beige} />}
      {items.map(([k, x]) => (
        <g key={k + x}>
          <ellipse cx={x + 100 * scale} cy={table + 52} rx={85 * scale} ry="14" fill="#000" opacity="0.2" />
          <g transform={`translate(${x} ${ty}) scale(${scale})`}>
            <GlyphShape kind={k} />
          </g>
        </g>
      ))}
    </Svg>
  )
}

export function HeroScene({ label }: SceneProps) {
  return (
    <DrinkRow
      label={label}
      vb="0 0 1600 900"
      table={640}
      scale={1.7}
      items={[
        ['flatwhite', 600],
        ['latte', 1130],
        ['cappuccino', 860],
      ]}
    />
  )
}
export function DrinksScene({ label }: SceneProps) {
  return <DrinkRow label={label} scale={1.5} items={[['americano', 10], ['cappuccino', 310], ['latte', 610], ['flatwhite', 900]]} />
}
export function ClassicScene({ label }: SceneProps) {
  return <DrinkRow label={label} scale={1.7} items={[['espresso', 40], ['americano', 400], ['doppio', 760]]} />
}
export function ColdScene({ label }: SceneProps) {
  return <DrinkRow label={label} scale={1.5} items={[['icedlatte', 0], ['strawberry', 300], ['colada', 600], ['tea', 900]]} />
}

/* ---------- ФАСАД (ілюстрація за описом вивіски) ---------- */
export function FacadeScene({ label }: SceneProps) {
  const p = useUid()
  return (
    <Svg vb="0 0 1200 900" label={label}>
      <Defs p={p} />
      <rect width="1200" height="900" fill="#CFC9BC" />
      <rect y="0" width="1200" height="120" fill="#BDB7AA" />
      {/* вивіска */}
      <rect x="110" y="140" width="980" height="170" rx="8" fill={C.graphite} />
      <rect x="110" y="140" width="980" height="6" fill="#fff" opacity="0.12" />
      <text x="600" y="262" textAnchor="middle" fontFamily="Unbounded, Onest, Arial, sans-serif" fontWeight="800" fontSize="104" fill="#E5E8E6" textLength="880" lengthAdjust="spacingAndGlyphs" transform="translate(4 5)" opacity="0.55">
        KVARTA KAVA
      </text>
      <text x="600" y="262" textAnchor="middle" fontFamily="Unbounded, Onest, Arial, sans-serif" fontWeight="800" fontSize="104" fill="#FFFFFF" textLength="880" lengthAdjust="spacingAndGlyphs">
        KVARTA KAVA
      </text>
      {/* козирок */}
      <path d="M90 310 L1110 310 L1150 392 L50 392Z" fill={C.awning} />
      <path d="M90 310 L1110 310 L1118 326 L82 326Z" fill="#fff" opacity="0.2" />
      <path d="M50 392 L1150 392 L1150 410 L50 410Z" fill="#0f6454" />
      {/* вітрини */}
      <rect x="110" y="420" width="1000" height="360" fill="#3d4440" />
      {[
        [130, 440, 400],
        [670, 440, 400],
      ].map(([x, y, w]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height="320" fill="#FFD9A0" opacity="0.9" />
          <rect x={x} y={y} width={w} height="320" fill={`url(#${p}day)`} opacity="0.3" />
          <rect x={x + 30} y={y + 190} width={w - 60} height="130" fill={C.woodDark} opacity="0.85" />
          <rect x={x + 30} y={y + 180} width={w - 60} height="14" fill={C.graphite} />
          <circle cx={x + w * 0.3} cy={y + 60} r="60" fill={`url(#${p}glow)`} />
          <circle cx={x + w * 0.7} cy={y + 60} r="60" fill={`url(#${p}glow)`} />
          <polygon points={`${x},${y} ${x + 120},${y} ${x + 30},${y + 320} ${x},${y + 320}`} fill="#fff" opacity="0.18" />
          <rect x={x} y={y} width={w} height="320" fill="none" stroke={C.wood} strokeWidth="16" />
          <rect x={x + w / 2 - 4} y={y} width="8" height="320" fill={C.wood} />
        </g>
      ))}
      {/* двері */}
      <rect x="548" y="440" width="104" height="340" fill="#FFD9A0" opacity="0.85" />
      <rect x="548" y="440" width="104" height="340" fill="none" stroke={C.wood} strokeWidth="16" />
      <rect x="560" y="610" width="80" height="8" fill={C.wood} />
      <rect x="626" y="590" width="6" height="90" rx="3" fill="#D5D9D8" />
      {/* тротуар */}
      <rect y="780" width="1200" height="120" fill="#9E998C" />
      <rect y="780" width="1200" height="12" fill="#B7B1A4" />
      <Plant x={80} y={730} s={1.5} pot={C.graphite} />
      <Plant x={1130} y={730} s={1.4} pot={C.graphite} />
      <Plant x={540} y={770} s={0.5} pot="#fff" />
      <Plant x={660} y={770} s={0.5} pot="#fff" />
    </Svg>
  )
}

const sceneMap: Record<SceneKind, (p: SceneProps) => ReactNode> = {
  hero: HeroScene,
  drinks: DrinksScene,
  classic: ClassicScene,
  cold: ColdScene,
  seasonal: SeasonalScene,
  cappuccino: CappuccinoScene,
  cup: CupScene,
  street: StreetScene,
  pastry: PastryScene,
  facade: FacadeScene,
}

export function Scene({ kind, label }: { kind: SceneKind; label: string }) {
  const Comp = sceneMap[kind]
  return <Comp label={label} />
}
