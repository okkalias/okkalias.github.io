import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { areas, type Area } from '../data/areas'
import { createPhotoSwap } from '../photoSwap'
import { travelTo } from '../scroll'
import { calm } from './motion'

export function Activities({ onOpen }: { onOpen: (area: Area) => void }) {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const last = useRef(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Fotoğraflar tek parça, yumuşak kenarlı bir geçişle değişir
  const photos = useRef<HTMLDivElement>(null)
  const [swap] = useState(() => createPhotoSwap(() => [...(photos.current?.querySelectorAll('img') ?? [])]))
  useEffect(() => { swap.show(active, !pinned() || travelTo.get() !== '') }, [active, swap])
  useEffect(() => () => swap.stop(), [swap])
  // Aktif satırın üst çizgisi, o alanda ne kadar kaydırıldığını gösterir
  const bar = useTransform(scrollYProgress, (p) => p * areas.length - step(p))

  // Masaüstünde bölüm sabit kalır, kaydırdıkça alanlar sırayla açılır; hover ve klavye de çalışır
  const sync = useCallback(() => {
    if (!pinned() || travelTo.get()) return
    const i = step(scrollYProgress.get())
    if (i !== last.current) { last.current = i; setActive(i) }
  }, [scrollYProgress])
  useMotionValueEvent(scrollYProgress, 'change', sync)
  // Menüyle geçerken alanlar tek tek açılıp kapanmaz
  useMotionValueEvent(travelTo, 'change', (id) => {
    if (id === 'faaliyetler') { last.current = 0; setActive(0) }
    if (!id) sync()
  })

  return (
    <section id="faaliyetler" data-pin ref={ref} className="relative motion-safe:lg:h-[460vh]">
      <div className="relative flex items-end overflow-hidden motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh">
      <div aria-hidden className="absolute inset-0 hidden lg:block">
        <div ref={photos} className="absolute inset-0 isolate overflow-hidden">
        {areas.map((a, i) => (
          <img key={a.no} src={a.image} alt="" style={{ objectPosition: a.position }} className={`absolute inset-0 size-full object-cover ${i ? 'invisible' : ''}`} />
        ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,9,11,.92)_0%,rgba(9,9,11,.82)_36%,rgba(9,9,11,.56)_54%,rgba(9,9,11,.05)_84%),linear-gradient(180deg,#09090B_0%,rgba(9,9,11,0)_22%,rgba(9,9,11,0)_78%,#09090B_99%)]" />
      </div>
      <div className="shell relative w-full pt-[clamp(80px,11vh,110px)] pb-[clamp(24px,6vh,72px)]">
        <h2 className="mb-[clamp(18px,3.4vh,48px)] text-[clamp(18px,1.5vw,22px)] font-medium text-zinc-300">Faaliyet Alanlarımız</h2>
        {areas.map((a, i) => {
          const on = i === active
          return (
            <h3 key={a.no}>
              <button type="button" aria-haspopup="dialog" onClick={() => { setActive(i); onOpen(a) }} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="relative block w-full pb-7 text-left lg:border-t lg:border-line lg:py-[clamp(10px,2vh,20px)]">
                {on && <motion.span aria-hidden style={{ scaleX: bar }} className="absolute -top-px left-0 hidden h-px w-full origin-left bg-bronze motion-safe:lg:block" />}
                <OpeningImage area={a} />
                <span className="flex items-baseline gap-[clamp(16px,3.4vw,56px)]">
                  <span className={`w-6 flex-none text-sm tabular-nums transition-colors duration-500 ${on ? 'text-bronze' : 'text-mist'}`}>{a.no}</span>
                  <span className={`min-w-0 flex-1 transition-transform duration-700 ease-calm ${on ? 'lg:translate-x-3' : ''}`}>
                    <span className={`block text-[clamp(30px,min(4vw,6.6vh),64px)] leading-[1.12] font-medium tracking-[-.035em] transition-colors duration-500 ${on ? '' : 'lg:text-[#9a9aa3]'}`}>{a.title}</span>
                    <span className={`grid grid-rows-[1fr] transition-all duration-700 ease-calm ${on ? '' : 'lg:grid-rows-[0fr] lg:opacity-0'}`}>
                      <span className="min-h-0 overflow-hidden">
                        <span className="flex flex-wrap items-baseline gap-x-8 gap-y-1.5 pt-3 pb-1">
                          <span className="max-w-[520px] text-zinc-300">{a.short}</span>
                          <span className="text-[15px] font-medium text-bronze">Kapsamı gör</span>
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </h3>
          )
        })}
      </div>
      </div>
    </section>
  )
}

const step = (p: number) => Math.min(areas.length - 1, Math.floor(p * areas.length))
const pinned = () => matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)').matches

/** Mobil fotoğraf: çerçeve yerinde durur, fotoğraf ekrana girince bir kez yumuşakça belirir. */
function OpeningImage({ area }: { area: Area }) {
  return (
    <motion.span initial="off" whileInView="on" viewport={{ once: true, margin: '0px 0px -10% 0px' }} className="mb-[18px] block aspect-[16/10] overflow-hidden bg-panel lg:hidden">
      <motion.img src={area.image} alt="" loading="lazy" variants={{ off: { opacity: 0, scale: 1.05 }, on: { opacity: 1, scale: 1 } }} transition={{ opacity: { duration: 0.8, ease: 'easeOut' }, scale: { duration: 1.4, ease: calm } }} style={{ objectPosition: area.position }} className="size-full object-cover" />
    </motion.span>
  )
}
