import { useEffect, useState } from 'react'
import { Logo } from './Logo'

/** Açılış oturumda bir kez oynar; animasyonun kendisi index.css içinde. */
const KEY = 'okkali-intro'
function seen() { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }
export const introPlays = typeof window !== 'undefined' && !seen() && !matchMedia('(prefers-reduced-motion: reduce)').matches
/** Hero animasyonları amblem menüye uçarken başlar */
export const introDelay = introPlays ? 1.8 : 0

export function Intro() {
  const [open, setOpen] = useState(introPlays)
  useEffect(() => {
    try { sessionStorage.setItem(KEY, '1') } catch { /* depolama kapalı olabilir */ }
    const t = setTimeout(() => setOpen(false), 2700)
    return () => clearTimeout(t)
  }, [])
  if (!open) return null
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-[80]">
      <div className="curt absolute inset-0 bg-ink" />
      <Logo className="overflow-visible" />
    </div>
  )
}
