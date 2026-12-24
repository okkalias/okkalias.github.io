import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { mountFacade } from '../facade'
import { mountGlass } from '../glass'
import { scrollToId } from '../scroll'
import { introDelay } from './Intro'
import { MaskLine, calm } from './motion'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const still = useRef<HTMLImageElement>(null)
  const live = useRef<HTMLCanvasElement>(null)
  const ask = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  // Sabit görselin üstüne canlı 3B cephe; "Hareketi Azalt" açıksa ya da WebGL yoksa görsel kalır
  useEffect(() => {
    if (!reduce && live.current && still.current) return mountFacade(live.current, still.current)
  }, [reduce])

  useEffect(() => mountGlass([ask.current!]), [])

  return (
    <section id="ust" ref={ref} className="relative flex h-svh min-h-[600px] items-end overflow-hidden">
      <div className="absolute inset-0 bottom-[3px] overflow-hidden">
        <motion.div style={{ y: reduce ? 0 : y }} className="absolute top-[-4%] left-0 h-[112%] w-full">
          <img ref={still} src="./img/hero.webp" alt="Gece ışığında dalgalanan, yatay kanatlı modern bir cephe" className="size-full object-cover object-[62%_30%] lg:object-[40%_30%]" />
          <canvas key={String(reduce)} ref={live} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000" />
        </motion.div>
      </div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_72%_40%,rgba(9,9,11,0)_35%,rgba(9,9,11,.72)_100%),linear-gradient(180deg,rgba(9,9,11,.5)_0%,rgba(9,9,11,0)_24%,rgba(9,9,11,.12)_46%,rgba(9,9,11,.5)_72%,#09090B_98%)]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0)_40%,rgba(9,9,11,.62)_64%)] lg:hidden" />
      <div className="shell relative w-full pb-[clamp(32px,5vh,56px)]">
        <h1 className="font-medium">
          <MaskLine delay={introDelay} className="text-[clamp(min(54px,15vw),11.6vw,196px)] leading-[.98] font-semibold tracking-[-.035em] [word-spacing:.1em] whitespace-nowrap">OKKALI A.Ş.</MaskLine>
          <span className="block h-[clamp(6px,1vw,18px)]" />
          <MaskLine delay={introDelay + 0.14} className="text-[clamp(min(27px,6.9vw),3.7vw,62px)] leading-[1.12] tracking-[-.035em]">Çok Yönlü Değer. <span className="text-bronze">Tek Çatı.</span></MaskLine>
        </h1>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: introDelay + 0.4, ease: calm }} className="mt-[clamp(28px,4vh,44px)] flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="text-[clamp(15px,1.25vw,18px)] text-pretty text-zinc-300">Gayrimenkul, inşaat, mimarlık, otomotiv ve sigorta.</p>
          <div className="flex items-center gap-3">
            <a href="#faaliyetler" onClick={(e) => { e.preventDefault(); scrollToId('faaliyetler') }} className="btn hb px-6 lg:px-7 py-3.5 whitespace-nowrap">Faaliyet Alanlarımız</a>
            <a ref={ask} href="#iletisim" onClick={(e) => { e.preventDefault(); scrollToId('iletisim') }} className="glass hb relative rounded-[6px] px-6 py-3.5 text-[15px] font-medium whitespace-nowrap">Bize ulaşın</a>
            <div aria-hidden className="ml-5 hidden h-14 w-px overflow-hidden bg-paper/20 lg:block">
              <motion.div className="h-7 w-px bg-bronze" animate={reduce ? undefined : { y: ['-100%', '220%', '220%'] }} transition={{ duration: 2.8, times: [0, 0.6, 1], repeat: Infinity, ease: [0.7, 0, 0.3, 1] }} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
