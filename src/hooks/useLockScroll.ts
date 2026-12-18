import { useEffect } from 'react'

/** Блокує прокрутку сторінки, поки відкрите меню або лайтбокс */
export function useLockScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [locked])
}
