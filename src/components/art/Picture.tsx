import type { GlyphKind, SceneKind } from '../../types'
import { Scene } from './scenes'
import { Glyph } from './glyphs'

interface PictureProps {
  alt: string
  /** Справжнє фото. Якщо немає — малюється ілюстрація */
  src?: string
  scene?: SceneKind
  glyph?: GlyphKind
  className?: string
  eager?: boolean
}

/** Показує фото, якщо воно задане, інакше — ілюстрацію в палітрі бренду */
export function Picture({ alt, src, scene, glyph, className = '', eager = false }: PictureProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div className={`h-full w-full ${className}`}>
      {scene ? <Scene kind={scene} label={alt} /> : glyph ? <Glyph kind={glyph} className="h-full w-full" /> : null}
    </div>
  )
}
