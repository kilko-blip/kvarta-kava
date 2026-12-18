import type { ReactNode } from 'react'
import { useId } from 'react'
import type { GlyphKind } from '../../types'
import { Croissant } from './parts'

const EDGE = '#E4DACA'

function Cup({ w = 88, h = 64, liquid, children, steam }: { w?: number; h?: number; liquid: string; children?: ReactNode; steam?: boolean }) {
  const cx = 100
  const base = 156
  const top = base - h
  const l = cx - w / 2
  const r = cx + w / 2
  const handle = `M${r - 3} ${top + 12} C${r + 28} ${top + 8} ${r + 28} ${top + 46} ${r - 10} ${top + 46}`
  return (
    <g>
      <ellipse cx={cx} cy={base + 6} rx={w * 0.78} ry={9} fill="#FFFFFF" stroke={EDGE} strokeWidth="2" />
      <path d={handle} stroke={EDGE} strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d={handle} stroke="#FFFFFF" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={`M${l} ${top} L${r} ${top} Q${r} ${base} ${cx + w / 3} ${base} L${cx - w / 3} ${base} Q${l} ${base} ${l} ${top}Z`} fill="#FFFFFF" stroke={EDGE} strokeWidth="2" />
      <ellipse cx={cx} cy={top} rx={w / 2} ry={10} fill="#FFFFFF" stroke={EDGE} strokeWidth="2" />
      <ellipse cx={cx} cy={top} rx={w / 2 - 5} ry={7} fill={liquid} />
      <g transform={`translate(${cx} ${top})`}>{children}</g>
      {steam && (
        <g stroke="#CFC5B3" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8">
          <path d={`M${cx - 10} ${top - 12} q-8 -10 0 -20 q8 -10 0 -20`} />
          <path d={`M${cx + 10} ${top - 14} q-8 -10 0 -20 q8 -10 0 -20`} />
        </g>
      )}
    </g>
  )
}

function Glass({ w = 66, h = 112, layers, children }: { w?: number; h?: number; layers: [number, number, string][]; children?: ReactNode }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const cx = 100
  const base = 160
  const top = base - h
  const l = cx - w / 2
  const r = cx + w / 2
  const d = `M${l} ${top} L${r} ${top} L${r - 8} ${base} Q${cx} ${base + 7} ${l + 8} ${base}Z`
  return (
    <g>
      <ellipse cx={cx} cy={base + 4} rx={w * 0.55} ry={6} fill="#000" opacity="0.1" />
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {layers.map(([a, b, c], i) => (
          <rect key={i} x={l} y={base - b * h} width={w} height={(b - a) * h + 1} fill={c} />
        ))}
      </g>
      <path d={d} fill="#FFFFFF" fillOpacity="0.18" stroke="#CFC8BA" strokeWidth="2.5" />
      <path d={`M${l + 8} ${top + 8} L${l + 12} ${base - 14}`} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      {children}
    </g>
  )
}

function Foam({ rx, color = '#F3E7D3', art = true }: { rx: number; color?: string; art?: boolean }) {
  return (
    <g>
      <ellipse cx="0" cy="0" rx={rx} ry={rx / 6.5} fill={color} />
      {art && (
        <g fill="none" stroke="#A67852" strokeWidth="2" strokeLinecap="round" opacity="0.9">
          <path d={`M${-rx * 0.5} 0 Q0 ${-rx / 5} ${rx * 0.5} 0`} />
          <path d={`M${-rx * 0.38} ${rx / 14} Q0 ${-rx / 9} ${rx * 0.38} ${rx / 14}`} />
          <path d={`M0 ${-rx / 8} L0 ${rx / 9}`} />
        </g>
      )}
    </g>
  )
}

export function GlyphShape({ kind }: { kind: GlyphKind }) {
  switch (kind) {
    case 'espresso':
      return (
        <Cup w={70} h={48} liquid="#3A2417">
          <ellipse cx="0" cy="0" rx="27" ry="4" fill="#B8794A" opacity="0.9" />
        </Cup>
      )
    case 'americano':
      return (
        <Cup w={96} h={70} liquid="#2E1C12">
          <ellipse cx="0" cy="0" rx="33" ry="4.5" fill="none" stroke="#6A4630" strokeWidth="2" />
        </Cup>
      )
    case 'doppio':
      return (
        <Cup w={82} h={56} liquid="#3A2417">
          <ellipse cx="0" cy="0" rx="31" ry="5" fill="#C08A57" opacity="0.95" />
          <ellipse cx="-8" cy="-1" rx="10" ry="1.6" fill="#E6BE8D" />
        </Cup>
      )
    case 'cappuccino':
      return (
        <Cup w={98} h={62} liquid="#7B5338">
          <Foam rx={38} />
        </Cup>
      )
    case 'flatwhite':
      return (
        <Cup w={92} h={58} liquid="#7B5338">
          <ellipse cx="0" cy="0" rx="34" ry="5" fill="#F3E7D3" />
          <ellipse cx="0" cy="0" rx="19" ry="2.8" fill="none" stroke="#8A5E3F" strokeWidth="2" />
          <path d="M-12 0 Q0 -5 12 0" stroke="#8A5E3F" strokeWidth="2" fill="none" />
        </Cup>
      )
    case 'cocoa':
      return (
        <Cup w={92} h={70} liquid="#4A2C1E" steam>
          <ellipse cx="0" cy="0" rx="34" ry="5" fill="#EBD9BF" />
          {[-16, -6, 5, 15, 0].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 ? 1 : -1} r="1.6" fill="#6B3E22" />
          ))}
        </Cup>
      )
    case 'raf':
      return (
        <g>
          <Cup w={92} h={66} liquid="#D9B88F" steam>
            <ellipse cx="0" cy="0" rx="35" ry="5" fill="#F6EDDD" />
            <circle cx="-14" cy="-2" r="7" fill="#6B3E22" />
            <circle cx="-14" cy="-2" r="2.5" fill="#3d2313" />
          </Cup>
          <line x1="112" y1="90" x2="146" y2="40" stroke="#8A5A33" strokeWidth="8" strokeLinecap="round" />
          <line x1="112" y1="90" x2="146" y2="40" stroke="#B07A4A" strokeWidth="2" strokeLinecap="round" />
        </g>
      )
    case 'filter':
      return (
        <Cup w={84} h={62} liquid="#8A4E2A" steam>
          <ellipse cx="0" cy="0" rx="30" ry="4" fill="none" stroke="#B87445" strokeWidth="2" />
        </Cup>
      )
    case 'drip':
      return (
        <g>
          <Cup w={74} h={44} liquid="#3A2417" />
          <path d="M58 70 L142 70 L116 112 L84 112Z" fill="#FFFFFF" stroke={EDGE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M66 74 L134 74 L113 106 L87 106Z" fill="#8A5A3C" opacity="0.75" />
          <rect x="82" y="110" width="36" height="6" rx="3" fill="#E4DACA" />
          <circle cx="100" cy="124" r="3" fill="#5B3B26" />
        </g>
      )
    case 'punch':
      return (
        <g>
          <Glass w={72} h={112} layers={[[0, 0.55, '#E58A1F'], [0.55, 0.86, '#F4B14D']]}>
            <g transform="translate(130 56)">
              <circle r="22" fill="#F59E2B" />
              <circle r="17" fill="#FBD08A" />
              {[0, 45, 90, 135].map((a) => (
                <line key={a} x1="-17" y1="0" x2="17" y2="0" stroke="#F59E2B" strokeWidth="2" transform={`rotate(${a})`} />
              ))}
            </g>
            <g stroke="#CFC5B3" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8">
              <path d="M92 36 q-7 -9 0 -18 q7 -9 0 -18" />
              <path d="M108 38 q-7 -9 0 -18 q7 -9 0 -18" />
            </g>
          </Glass>
        </g>
      )
    case 'slush':
      return (
        <Glass w={70} h={116} layers={[[0, 0.5, '#5FC0AE'], [0.5, 0.9, '#B8E8DE']]}>
          {[
            [88, 70],
            [104, 92],
            [96, 118],
            [110, 66],
            [90, 100],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#FFFFFF" opacity="0.85" />
          ))}
          <line x1="108" y1="76" x2="124" y2="22" stroke="#344638" strokeWidth="7" strokeLinecap="round" />
          <line x1="108" y1="76" x2="124" y2="22" stroke="#188D79" strokeWidth="2" strokeLinecap="round" />
        </Glass>
      )
    case 'rafclassic':
      return (
        <Cup w={92} h={66} liquid="#E9D3B0" steam>
          <ellipse cx="0" cy="0" rx="35" ry="5" fill="#F6EDDD" />
        </Cup>
      )
    case 'pistachio':
      return (
        <Cup w={98} h={62} liquid="#7B5338">
          <Foam rx={38} color="#CFE0A8" art={false} />
          {[-18, -8, 4, 14, 22, -2].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 ? 1.5 : -1.5} r="2" fill="#6F9142" />
          ))}
        </Cup>
      )
    case 'pear':
      return (
        <g>
          <Cup w={98} h={62} liquid="#7B5338">
            <Foam rx={38} />
          </Cup>
          <g transform="translate(142 98) rotate(18)">
            <ellipse cx="0" cy="6" rx="11" ry="14" fill="#D8E39A" />
            <circle cx="0" cy="-8" r="6" fill="#D8E39A" />
            <line x1="0" y1="-14" x2="2" y2="-22" stroke="#6B4A2B" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="6" cy="-18" rx="6" ry="3" fill="#6F9142" />
          </g>
        </g>
      )
    case 'pumpkin':
      return (
        <Cup w={92} h={64} liquid="#C8782E" steam>
          <ellipse cx="0" cy="0" rx="35" ry="5" fill="#F3E1C4" />
          {[-18, -6, 8, 18, 0].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 ? 1.5 : -1.5} r="1.7" fill="#8A4E1E" />
          ))}
        </Cup>
      )
    case 'icedlatte':
      return (
        <Glass w={70} h={116} layers={[[0, 0.55, '#E8D6BC'], [0.55, 0.9, '#A97A4D']]}>
          {[
            [86, 70],
            [104, 84],
            [92, 100],
            [108, 66],
          ].map(([x, y], i) => (
            <rect key={i} x={x - 9} y={y - 9} width="18" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.55" stroke="#FFFFFF" strokeOpacity="0.9" transform={`rotate(${i * 14 - 10} ${x} ${y})`} />
          ))}
          <line x1="110" y1="80" x2="126" y2="22" stroke="#344638" strokeWidth="7" strokeLinecap="round" />
        </Glass>
      )
    case 'strawberry':
      return (
        <Glass w={70} h={116} layers={[[0, 0.4, '#E9566B'], [0.4, 0.68, '#F6A9B6'], [0.68, 0.94, '#FFF4EE']]}>
          <g transform="translate(130 58)">
            <path d="M0 -12 C14 -12 16 6 0 18 C-16 6 -14 -12 0 -12Z" fill="#E03A52" />
            <path d="M-8 -12 L0 -20 L8 -12 L0 -8Z" fill="#4E8A4A" />
          </g>
          <line x1="104" y1="76" x2="118" y2="22" stroke="#188D79" strokeWidth="6" strokeLinecap="round" />
        </Glass>
      )
    case 'colada':
      return (
        <Glass w={72} h={112} layers={[[0, 0.78, '#F7EBC4'], [0.78, 0.96, '#FFFFFF']]}>
          <g transform="translate(132 62)">
            <path d="M-16 8 A16 16 0 0 1 16 8 L10 8 A10 10 0 0 0 -10 8Z" fill="#F4C93D" transform="rotate(-20)" />
            <path d="M-6 -4 L0 -16 L6 -4" fill="#4E8A4A" />
          </g>
          <line x1="104" y1="80" x2="122" y2="24" stroke="#F4C93D" strokeWidth="6" strokeLinecap="round" />
        </Glass>
      )
    case 'tea':
      return (
        <g>
          <Cup w={84} h={60} liquid="#A3342E" steam />
          {[
            [158, 160],
            [150, 164],
            [162, 168],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y - 8} r="6" fill="#C93A32" stroke="#8E2420" strokeWidth="1.5" />
          ))}
        </g>
      )
    case 'chocolate':
      return (
        <g>
          <ellipse cx="100" cy="158" rx="70" ry="12" fill="#FFFFFF" stroke={EDGE} strokeWidth="2" />
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <g key={`${r}${c}`}>
                <rect x={56 + c * 30} y={92 + r * 28} width="26" height="24" rx="4" fill="#3E2415" />
                <rect x={60 + c * 30} y={96 + r * 28} width="18" height="16" rx="3" fill="#5B3B26" />
              </g>
            )),
          )}
          <path d="M70 80 L130 80 L124 90 L76 90Z" fill="#B9BDBB" opacity="0.7" />
        </g>
      )
    case 'latte':
      return <LatteShape />
    case 'croissant':
      return <Croissant x={100} y={112} s={1.15} />
    case 'bakery':
      return (
        <g>
          <ellipse cx="100" cy="150" rx="72" ry="14" fill="#FFFFFF" stroke={EDGE} strokeWidth="2" />
          <ellipse cx="100" cy="128" rx="48" ry="26" fill="#B8742B" />
          <ellipse cx="100" cy="120" rx="48" ry="26" fill="#D9A04C" />
          <path d="M100 120 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a18 18 0 1 1 36 0 a26 26 0 1 1 -52 0" fill="none" stroke="#8A5A3C" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <path d="M70 110 q10 -10 22 -6 q12 -9 24 -2 q14 -4 18 8 q-30 8 -64 0Z" fill="#FFFFFF" opacity="0.85" />
        </g>
      )
    case 'icecream':
      return (
        <g>
          <ellipse cx="100" cy="176" rx="22" ry="4" fill="#000" opacity="0.1" />
          <path d="M72 104 L128 104 L100 174Z" fill="#E2B56A" />
          <g stroke="#C48F45" strokeWidth="2" opacity="0.8">
            <line x1="82" y1="108" x2="110" y2="150" />
            <line x1="92" y1="106" x2="118" y2="140" />
            <line x1="118" y1="108" x2="90" y2="150" />
            <line x1="108" y1="106" x2="84" y2="138" />
          </g>
          <circle cx="100" cy="90" r="32" fill="#F6E3C8" />
          <path d="M70 100 q4 14 10 6 q4 10 10 2 q4 10 10 0 q6 10 12 0 q6 8 10 -2 q6 6 8 -6Z" fill="#F6E3C8" />
          <circle cx="100" cy="62" r="26" fill="#F4C6D0" />
          <circle cx="92" cy="54" r="6" fill="#FFFFFF" opacity="0.5" />
          <circle cx="112" cy="74" r="2.5" fill="#8A5A3C" />
          <circle cx="90" cy="70" r="2.5" fill="#8A5A3C" />
        </g>
      )
    case 'pastila':
      return (
        <g>
          <ellipse cx="100" cy="158" rx="70" ry="12" fill="#FFFFFF" stroke={EDGE} strokeWidth="2" />
          {[
            [54, 118, '#F3D7D3', -6],
            [98, 122, '#F7E6DA', 4],
            [76, 86, '#F6DCCB', 2],
            [120, 90, '#F3D7D3', -4],
          ].map(([x, y, f, r], i) => (
            <g key={i} transform={`rotate(${r} ${Number(x) + 22} ${Number(y) + 18})`}>
              <rect x={Number(x)} y={Number(y) + 6} width="46" height="36" rx="7" fill="#D9B7AE" opacity="0.5" />
              <rect x={x} y={y} width="46" height="36" rx="7" fill={String(f)} />
              <circle cx={Number(x) + 12} cy={Number(y) + 10} r="1.6" fill="#FFFFFF" />
              <circle cx={Number(x) + 30} cy={Number(y) + 22} r="1.6" fill="#FFFFFF" />
              <circle cx={Number(x) + 20} cy={Number(y) + 28} r="1.6" fill="#FFFFFF" />
            </g>
          ))}
        </g>
      )
    default:
      return null
  }
}

const labels: Record<GlyphKind, string> = {
  espresso: 'Еспресо',
  americano: 'Американо',
  doppio: 'Допіо',
  cappuccino: 'Капучино',
  latte: 'Лате',
  flatwhite: 'Флет уайт',
  cocoa: 'Какао',
  raf: 'Пряний раф',
  filter: 'Фільтр',
  drip: 'Дріп',
  punch: 'Мандариновий пунш',
  slush: 'Слаш',
  croissant: 'Круасани',
  bakery: 'Домашня випічка',
  icecream: 'Морозиво',
  pastila: 'Пастила',
  rafclassic: 'Класичний раф',
  pistachio: 'Фісташкове капучино',
  pear: 'Капучино-груша',
  pumpkin: 'Гарбузове лате',
  icedlatte: 'Айс-лате',
  strawberry: 'Полуничний cold foam',
  colada: 'Безалкогольна піна-колада',
  tea: 'Калиновий чай',
  chocolate: 'Шоколад',
}

/** Ілюстрація позиції меню; на латте — шарова склянка */
export function Glyph({ kind, className }: { kind: GlyphKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`Ілюстрація: ${labels[kind]}`} preserveAspectRatio="xMidYMid meet">
      <circle cx="100" cy="102" r="86" fill="#FFFFFF" opacity="0.55" />
      <ellipse cx="100" cy="170" rx="58" ry="6" fill="#9A7252" opacity="0.18" />
      <g transform="translate(0 -10)">
        <GlyphShape kind={kind} />
      </g>
    </svg>
  )
}

export function LatteShape() {
  return (
    <Glass w={68} h={118} layers={[[0, 0.48, '#EBD9BF'], [0.48, 0.62, '#6B4630'], [0.62, 0.9, '#B98B5E'], [0.9, 1, '#F6EDDD']]} />
  )
}
