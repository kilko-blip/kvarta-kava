const sizes = {
  sm: 'text-[0.78rem] px-2.5 py-1.5',
  md: 'text-[0.95rem] px-3.5 py-2',
  lg: 'text-[1.35rem] px-5 py-3',
}

/** Текстовий логотип у стилі вивіски: графітова табличка, білі об’ємні літери, бірюзовий козирок */
export function Logo({ size = 'md', className = '' }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      className={`inline-flex flex-col overflow-hidden rounded-[5px] shadow-[0_2px_10px_rgba(0,0,0,0.25)] ${className}`}
      aria-label="KVARTA KAVA"
    >
      <span className="h-[5px] bg-awning" aria-hidden="true" />
      <span
        className={`sign-letters bg-graphite font-display font-extrabold leading-none tracking-[0.07em] text-white ${sizes[size]}`}
        aria-hidden="true"
      >
        KVARTA KAVA
      </span>
    </span>
  )
}
