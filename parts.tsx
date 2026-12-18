import { useId } from 'react'

export const C = {
  milk: '#F5F1E8',
  beige: '#E8DFD1',
  tan: '#B99A7B',
  wood: '#9A7252',
  woodDark: '#7C5B40',
  forest: '#344638',
  graphite: '#252927',
  awning: '#188D79',
  white: '#FFFFFF',
} as const

/** Унікальний префікс id, щоб градієнти кількох SVG на сторінці не конфліктували */
export function useUid() {
  return useId().replace(/[^a-zA-Z0-9]/g, '')
}

export function Defs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F0E8D9" />
        <stop offset="1" stopColor="#DACDB8" />
      </linearGradient>
      <linearGradient id={`${p}day`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFBEF" />
        <stop offset="1" stopColor="#CFE7E0" />
      </linearGradient>
      <linearGradient id={`${p}floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#A98262" />
        <stop offset="1" stopColor="#876244" />
      </linearGradient>
      <linearGradient id={`${p}wood`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#A67D5C" />
        <stop offset="1" stopColor="#8E6746" />
      </linearGradient>
      <linearGradient id={`${p}shaft`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF6DD" stopOpacity="0.55" />
        <stop offset="1" stopColor="#FFF6DD" stopOpacity="0" />
      </linearGradient>
      <radialGradient id={`${p}glow`}>
        <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.9" />
        <stop offset="1" stopColor="#FFD9A0" stopOpacity="0" />
      </radialGradient>
      <filter id={`${p}blur`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      <filter id={`${p}soft`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  )
}

const leafPath = 'M0 0 C -15 -30 -15 -72 0 -104 C 15 -72 15 -30 0 0Z'

export function Plant({ x, y, s = 1, pot = C.beige }: { x: number; y: number; s?: number; pot?: string }) {
  const leaves: [number, number, string][] = [
    [-62, 0.78, '#2F6B4A'],
    [-38, 1.0, '#3F8A5C'],
    [-14, 1.15, '#25573C'],
    [10, 1.05, '#3F8A5C'],
    [34, 0.95, '#2F6B4A'],
    [60, 0.74, '#25573C'],
  ]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="translate(0 -4)">
        {leaves.map(([r, l, f], i) => (
          <path key={i} d={leafPath} fill={f} transform={`rotate(${r}) scale(${l})`} />
        ))}
      </g>
      <rect x="-40" y="-6" width="80" height="13" rx="4" fill={pot} />
      <path d="M-34 6 L34 6 L26 60 Q25 66 19 66 L-19 66 Q-25 66 -26 60Z" fill={pot} />
      <path d="M-34 6 L34 6 L33 14 L-33 14Z" fill="#000" opacity="0.08" />
    </g>
  )
}

export function Vine({ x, y, n = 8, gap = 26 }: { x: number; y: number; n?: number; gap?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 0 ${Array.from({ length: n }, (_, i) => `Q ${i % 2 ? -10 : 10} ${i * gap + gap / 2} 0 ${(i + 1) * gap}`).join(' ')}`}
        stroke="#2F6B4A"
        strokeWidth="3"
        fill="none"
      />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(0 ${(i + 1) * gap})`}>
          <ellipse cx="-14" cy="-6" rx="14" ry="7" fill={i % 2 ? '#3F8A5C' : '#2F6B4A'} transform="rotate(-24 -14 -6)" />
          <ellipse cx="14" cy="-14" rx="14" ry="7" fill={i % 2 ? '#2F6B4A' : '#3F8A5C'} transform="rotate(24 14 -14)" />
        </g>
      ))}
    </g>
  )
}

export function Pendant({ x, len, p }: { x: number; len: number; p: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx="0" cy={len + 10} r="110" fill={`url(#${p}glow)`} />
      <line x1="0" y1="0" x2="0" y2={len} stroke="#0f1211" strokeWidth="3" />
      <path d={`M-38 ${len + 30} Q-38 ${len - 4} 0 ${len - 8} Q38 ${len - 4} 38 ${len + 30}Z`} fill="#1a1e1c" />
      <ellipse cx="0" cy={len + 30} rx="38" ry="5" fill="#FFE2B0" />
    </g>
  )
}

export function Window({ x, y, w, h, p, trees = true }: { x: number; y: number; w: number; h: number; p: string; trees?: boolean }) {
  const clip = `${p}clip${x}${y}`
  return (
    <g>
      <clipPath id={clip}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${p}day)`} />
      {trees && (
        <g clipPath={`url(#${clip})`} filter={`url(#${p}blur)`} opacity="0.75">
          <circle cx={x + w * 0.2} cy={y + h * 0.85} r={h * 0.22} fill="#7FB08A" />
          <circle cx={x + w * 0.5} cy={y + h * 0.95} r={h * 0.28} fill="#6AA079" />
          <circle cx={x + w * 0.82} cy={y + h * 0.82} r={h * 0.2} fill="#8DBB95" />
          <rect x={x} y={y + h * 0.72} width={w} height={h * 0.3} fill="#9CC5A2" opacity="0.5" />
        </g>
      )}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={C.wood} strokeWidth="16" />
      <rect x={x + w / 3 - 4} y={y} width="8" height={h} fill={C.wood} />
      <rect x={x + (2 * w) / 3 - 4} y={y} width="8" height={h} fill={C.wood} />
      <rect x={x} y={y + h * 0.62} width={w} height="8" fill={C.wood} />
      <rect x={x - 14} y={y + h + 6} width={w + 28} height="14" rx="3" fill={C.woodDark} />
    </g>
  )
}

export function Stool({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="-16" y1="0" x2="-22" y2="92" stroke={C.graphite} strokeWidth="5" strokeLinecap="round" />
      <line x1="16" y1="0" x2="22" y2="92" stroke={C.graphite} strokeWidth="5" strokeLinecap="round" />
      <line x1="-19" y1="52" x2="19" y2="52" stroke={C.graphite} strokeWidth="4" />
      <ellipse cx="0" cy="0" rx="30" ry="8" fill={C.wood} />
      <rect x="-30" y="0" width="60" height="9" rx="4" fill={C.woodDark} />
    </g>
  )
}

export function RoundTable({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="8" x2="0" y2="80" stroke={C.graphite} strokeWidth="7" />
      <ellipse cx="0" cy="82" rx="26" ry="6" fill={C.graphite} />
      <ellipse cx="0" cy="0" rx="56" ry="12" fill={C.wood} />
      <rect x="-56" y="0" width="112" height="8" rx="4" fill={C.woodDark} />
    </g>
  )
}

/** Паперовий стаканчик із текстовим логотипом KVARTA KAVA (текст SVG, а не растр) */
export function TakeawayCup({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="184" rx="58" ry="9" fill="#000" opacity="0.18" />
      <path d="M-64 0 L64 0 L51 172 Q50 184 38 184 L-38 184 Q-50 184 -51 172Z" fill="#FFFFFF" />
      <path d="M-64 0 L-51 172 Q-50 184 -38 184 L-30 184 L-46 0Z" fill="#E7DFD0" opacity="0.7" />
      <rect x="-58" y="-2" width="116" height="8" fill="#E9E2D3" />
      <rect x="-70" y="-24" width="140" height="24" rx="9" fill="#F5F1E8" stroke="#DCD2BF" strokeWidth="1.5" />
      <rect x="-60" y="-40" width="120" height="20" rx="10" fill="#FBF8F1" stroke="#DCD2BF" strokeWidth="1.5" />
      <rect x="-12" y="-33" width="24" height="5" rx="2.5" fill="#CFC5B1" />
      <rect x="-40" y="48" width="80" height="4" rx="2" fill={C.awning} />
      <text x="0" y="82" textAnchor="middle" fontFamily="Unbounded, Onest, Arial, sans-serif" fontWeight="800" fontSize="19" fill={C.forest} letterSpacing="1" textLength="86" lengthAdjust="spacingAndGlyphs">
        KVARTA
      </text>
      <text x="0" y="108" textAnchor="middle" fontFamily="Unbounded, Onest, Arial, sans-serif" fontWeight="800" fontSize="19" fill={C.forest} letterSpacing="1" textLength="64" lengthAdjust="spacingAndGlyphs">
        KAVA
      </text>
      <rect x="-22" y="120" width="44" height="3" rx="1.5" fill={C.awning} />
    </g>
  )
}

export function Croissant({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const segs: [number, number, number, number, number][] = [
    [-62, 6, 18, 12, -50],
    [-38, -6, 26, 20, -28],
    [0, -12, 34, 25, 0],
    [38, -6, 26, 20, 28],
    [62, 6, 18, 12, 50],
  ]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="28" rx="80" ry="9" fill="#000" opacity="0.15" />
      {segs.map(([cx, cy, rx, ry, r], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy + 8} rx={rx} ry={ry} fill="#B8742B" transform={`rotate(${r} ${cx} ${cy + 8})`} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? '#D9A04C' : '#E2AE5C'} transform={`rotate(${r} ${cx} ${cy})`} />
          <ellipse cx={cx - rx * 0.2} cy={cy - ry * 0.3} rx={rx * 0.5} ry={ry * 0.25} fill="#F0C887" opacity="0.7" transform={`rotate(${r} ${cx} ${cy})`} />
        </g>
      ))}
    </g>
  )
}

export function EspressoMachine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="10" y="-18" width="220" height="18" rx="6" fill="#343A37" />
      {[34, 70, 106].map((cx) => (
        <g key={cx}>
          <rect x={cx} y="-34" width="26" height="18" rx="4" fill="#FFFFFF" />
          <rect x={cx + 4} y="-30" width="18" height="3" fill="#E7DFD0" />
        </g>
      ))}
      <rect x="0" y="0" width="240" height="122" rx="12" fill={C.graphite} />
      <rect x="0" y="40" width="240" height="6" fill={C.awning} />
      <circle cx="120" cy="22" r="12" fill="#FFFFFF" />
      <line x1="120" y1="22" x2="127" y2="16" stroke={C.graphite} strokeWidth="2" />
      {[56, 184].map((cx) => (
        <g key={cx}>
          <rect x={cx - 17} y="80" width="34" height="22" rx="5" fill="#B9BDBB" />
          <rect x={cx - 3} y="102" width="6" height="10" fill="#8d9391" />
          <rect x={cx - 38} y="94" width="30" height="8" rx="4" fill="#111413" />
        </g>
      ))}
      <line x1="228" y1="52" x2="252" y2="112" stroke="#B9BDBB" strokeWidth="5" strokeLinecap="round" />
      <rect x="6" y="122" width="228" height="14" rx="4" fill="#161918" />
      {[56, 184].map((cx) => (
        <g key={cx}>
          <rect x={cx - 15} y="106" width="30" height="16" rx="3" fill="#FFFFFF" />
          <rect x={cx - 11} y="109" width="22" height="3" fill="#6a4a30" />
        </g>
      ))}
    </g>
  )
}

export function Grinder({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 -70 L30 -70 L17 -8 L-17 -8Z" fill="#FFFFFF" fillOpacity="0.28" stroke="#D5D2CA" strokeWidth="2" />
      <path d="M-24 -40 L24 -40 L17 -8 L-17 -8Z" fill="#5B3B26" />
      <circle cx="-8" cy="-30" r="4" fill="#4a2f1d" />
      <circle cx="8" cy="-24" r="4" fill="#6b4630" />
      <rect x="-21" y="-10" width="42" height="92" rx="7" fill={C.graphite} />
      <rect x="-21" y="12" width="42" height="5" fill={C.awning} />
      <rect x="-7" y="52" width="14" height="18" rx="3" fill="#B9BDBB" />
      <rect x="-27" y="76" width="54" height="10" rx="4" fill="#161918" />
    </g>
  )
}

export function CupStack({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-22 ${-18 * i - 18} L22 ${-18 * i - 18} L18 ${-18 * i} L-18 ${-18 * i}Z`} fill="#FFFFFF" stroke="#E1D8C7" strokeWidth="1.5" />
      ))}
      <rect x="-24" y="-92" width="48" height="6" rx="3" fill="#E8DFD1" />
    </g>
  )
}

export function DessertCase({ x, y, w = 190, h = 112, p }: { x: number; y: number; w?: number; h?: number; p: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-6" y={h} width={w + 12} height="14" rx="4" fill={`url(#${p}wood)`} />
      <rect x="0" y="0" width={w} height={h} rx="8" fill="#FFFFFF" fillOpacity="0.32" stroke={C.wood} strokeWidth="5" />
      <line x1="6" y1={h / 2} x2={w - 6} y2={h / 2} stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="3" />
      <Croissant x={w * 0.26} y={h * 0.36} s={0.34} />
      <Croissant x={w * 0.72} y={h * 0.36} s={0.34} rot={-6} />
      <circle cx={w * 0.2} cy={h * 0.82} r="14" fill="#E8C9A0" />
      <circle cx={w * 0.2} cy={h * 0.82 - 6} r="10" fill="#C98B52" />
      <path d={`M${w * 0.42} ${h * 0.92} L${w * 0.6} ${h * 0.92} L${w * 0.51} ${h * 0.62}Z`} fill="#F1D9D0" />
      <rect x={w * 0.42} y={h * 0.86} width={w * 0.18} height="5" fill="#8A5A3C" />
      <circle cx={w * 0.8} cy={h * 0.82} r="15" fill="#F4E6CF" />
      <circle cx={w * 0.8} cy={h * 0.82} r="8" fill="#D9A25C" />
      <rect x="10" y="8" width="26" height={h - 16} rx="4" fill="#FFFFFF" opacity="0.2" />
    </g>
  )
}
