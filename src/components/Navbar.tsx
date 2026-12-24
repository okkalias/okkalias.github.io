import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { mountGlass } from '../glass'
import { mountNavPill } from '../navPill'
import { contact } from '../data/areas'
import { scrollToId } from '../scroll'
import { introPlays } from './Intro'
import { Logo } from './Logo'

const links = [['hakkimizda', 'Hakkımızda'], ['faaliyetler', 'Faaliyetler'], ['yaklasim', 'Yaklaşım']] as const

const sections = ['ust', 'hakkimizda', 'faaliyetler', 'yaklasim', 'konum', 'iletisim']

export function Navbar() {
  const [current, setCurrent] = useState('')
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const glass = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLElement>(null)
  useEffect(() => mountGlass([glass.current!]), [])
  useEffect(() => mountNavPill(nav.current!), [])
  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 24)
    setCurrent(sections.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.45) ?? '')
  })

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    setMenu(false)
    scrollToId(id)
  }
  const solid = scrolled || menu

  return (
    <header className="sticky top-2.5 z-40 mt-2.5 -mb-[74px] h-16">
      <div className="shell relative z-1 flex h-16 items-center justify-between gap-6">
        <div ref={glass} aria-hidden className={`glass navglass ${solid ? 'solid' : ''}`} />
        <a href="#ust" onClick={go('ust')} aria-label="OKKALI A.Ş. ana sayfa" className={`${introPlays ? 'navlogo ' : ''}brand relative flex items-center gap-3 py-2.5 text-[17px] font-semibold tracking-[.06em] whitespace-nowrap`}><Logo className="w-[34px]" />OKKALI A.Ş.</a>
        <nav ref={nav} aria-label="Ana menü" className="relative flex items-center gap-1 text-sm">
          <span data-pill aria-hidden className="navpill" />
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)} aria-current={current === id ? 'true' : undefined} className="nl hidden lg:block">{label}</a>
          ))}
          <a href="#iletisim" onClick={go('iletisim')} className="navcta px-[18px] py-2 lg:ml-3">İletişim</a>
          <a href={contact.phoneHref} aria-label={`Bizi arayın: ${contact.phone}`} className="ib"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>
          <button type="button" aria-label={menu ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={menu} onClick={() => setMenu(!menu)} className="ib"><span className="bars" /></button>
        </nav>
      </div>
      {menu && (
        <div className="lg:hidden">
          <div aria-hidden onClick={() => setMenu(false)} className="fixed inset-0" />
          <div className="glass sheet">
            {[...links, ['iletisim', 'İletişim'] as const].map(([id, label]) => <a key={id} href={`#${id}`} onClick={go(id)} className="block border-b border-paper/15 py-3 text-[18px] leading-[22px] font-medium tracking-[-.01em]">{label}</a>)}
            <a href={contact.phoneHref} className="mt-1 flex items-center justify-between pt-2.5 text-sm leading-6 text-zinc-300">Bizi arayın<span className="font-semibold text-paper">{contact.phone}</span></a>
          </div>
        </div>
      )}
    </header>
  )
}
