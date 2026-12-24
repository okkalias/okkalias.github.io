import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { contact, type Area } from '../data/areas'
import { mountGlass } from '../glass'
import { lockScroll } from '../scroll'
import { calm } from './motion'

type Props = { area: Area | null; onClose: () => void }

export function AreaDrawer({ area, onClose }: Props) {
  return <AnimatePresence>{area && <Panel key={area.no} area={area} onClose={onClose} />}</AnimatePresence>
}

function Panel({ area, onClose }: { area: Area } & Omit<Props, 'area'>) {
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    lockScroll(true)
    closeBtn.current?.focus({ preventScroll: true })
    return () => { lockScroll(false); if (document.activeElement === document.body) previous?.focus({ preventScroll: true }) }
  }, [])

  useEffect(() => mountGlass([closeBtn.current!]), [])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') return onClose()
    if (e.key !== 'Tab') return
    const items = [...panel.current!.querySelectorAll<HTMLElement>('button, a[href]')]
    const first = items[0], last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }

  return (
    <>
      <motion.div aria-hidden onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-50 bg-ink/65" />
      <motion.div ref={panel} role="dialog" aria-modal="true" aria-labelledby="alan-baslik" data-lenis-prevent onKeyDown={onKeyDown} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.75, ease: calm }} className="fixed inset-y-0 right-0 z-[60] w-[min(580px,100%)] overflow-y-auto overscroll-contain border-l border-paper/10 bg-panel">
        <div className="relative h-[clamp(180px,30vh,300px)] overflow-hidden">
          <motion.img src={area.image} alt="" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: calm }} style={{ objectPosition: area.position }} className="size-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,20,.35),rgba(17,17,20,0)_45%,#111114)]" />
          <button ref={closeBtn} type="button" onClick={onClose} className="glass !absolute top-4 right-4 h-11 rounded-[6px] px-[18px] text-sm">Kapat</button>
        </div>
        <div className="px-[clamp(20px,4vw,44px)] pt-5 pb-11">
          <p className="text-sm text-bronze tabular-nums">{area.no}</p>
          <h2 id="alan-baslik" className="mt-2 text-[clamp(30px,3vw,42px)] leading-[1.14] font-medium tracking-[-.035em]">{area.title}</h2>
          <p className="mt-[18px] text-[17px] text-pretty text-mist">{area.scope}</p>
          {area.highlight && <p className="mt-7 rounded-[2px] border border-bronze px-6 py-[22px] text-[19px] leading-[1.4] font-medium text-balance">{area.highlight}</p>}
          <ul className="mt-7 border-b border-line">
            {area.services.map((s) => <li key={s} className="border-t border-line py-3.5">{s}</li>)}
          </ul>
          <a href={contact.phoneHref} className="btn mt-8 flex min-h-[54px] w-full items-center justify-center gap-2.5">Bizi arayın <span className="tabular-nums">{contact.phone}</span></a>
        </div>
      </motion.div>
    </>
  )
}
