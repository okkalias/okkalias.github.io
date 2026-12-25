import { motionValue } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect } from 'react'

let lenis: Lenis | null = null

/** Lenis'i kurar; "Hareketi Azalt" açıksa yerel kaydırma kullanılır. */
export function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.12, autoRaf: true })
    return () => { lenis?.destroy(); lenis = null }
  }, [])
}

const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)

/** Menüyle geçiş sürerken hedef bölümün adı, diğer zamanlarda boş. Sabit bölümler buna göre bekler. */
export const travelTo = motionValue('')
let raf = 0
const stopTravel = () => { cancelAnimationFrame(raf); travelTo.set('') }
// Kullanıcı araya girerse geçiş biter
if (typeof window !== 'undefined') for (const e of ['wheel', 'touchstart'] as const) window.addEventListener(e, stopTravel, { passive: true })

/**
 * Sabit duran bölümlerin ([data-pin]) kaydırma payı. Menüyle geçerken bu pay atlanır:
 * o aralıkta ekranda bir şey değişmediği için sıçrama görünmez, geçiş takılmaz.
 */
function pinnedRanges() {
  return [...document.querySelectorAll<HTMLElement>('[data-pin]')]
    .map((el) => { const r = el.getBoundingClientRect(); const a = r.top + scrollY; return [a, a + r.height - innerHeight] as const })
    .filter(([a, b]) => matchMedia('(min-width: 64rem)').matches && b > a)
}

/** Bütün menü bağlantıları aynı hareketi kullanır: yumuşak kalkış, yumuşak duruş. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  stopTravel()
  const start = scrollY
  const pinned = id === 'ust' || id === 'faaliyetler'
  const pad = pinned ? 0 : parseFloat(getComputedStyle(el).paddingTop) || parseFloat(getComputedStyle(el.firstElementChild!).paddingTop) || 0
  const max = document.documentElement.scrollHeight - innerHeight
  const to = Math.max(0, Math.min(max, id === 'ust' ? 0 : el.getBoundingClientRect().top + start + Math.max(0, pad - 120)))
  if (!lenis) return window.scrollTo(0, to)

  const pins = pinnedRanges()
  const down = to > start
  const pack = (y: number) => y - pins.reduce((n, [a, b]) => n + Math.max(0, Math.min(y, b) - a), 0)
  const unpack = (v: number) => pins.reduce((y, [a, b]) => ((down ? y >= a : y > a) ? y + b - a : y), v)
  const from = pack(start)
  const distance = pack(to) - from
  const ms = Math.min(1800, 900 + (Math.abs(distance) / innerHeight) * 220)
  const t0 = performance.now()
  const go = (y: number) => lenis?.scrollTo(y, { immediate: true, force: true })
  travelTo.set(id)
  const step = (t: number) => {
    const x = Math.min(1, Math.max(0, (t - t0) / ms))
    if (x === 1) { go(to); raf = requestAnimationFrame(() => { raf = requestAnimationFrame(stopTravel) }); return }
    go(unpack(from + distance * easeInOut(x)))
    raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis?.stop()
  else lenis?.start()
}
