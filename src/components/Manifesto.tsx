import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'
import { Reveal } from './motion'

const pillars = [
  ['5 Ana Sektör', 'Birbirini tamamlayan hizmetler'],
  ['Ankara / Yenimahalle', 'Şirket merkezi'],
  ['Tek Noktadan Danışmanlık', 'Tüm süreç için tek muhatap'],
]

export function Manifesto() {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'start 0.38'] })
  const p = useTransform(scrollYProgress, [0, 1], [-2, 110])

  return (
    <section id="hakkimizda" className="shell pt-[clamp(96px,13vw,200px)] pb-[clamp(88px,11vw,168px)]">
      <motion.h2 ref={ref} style={{ '--p': reduce ? 110 : p } as unknown as CSSProperties} className="max-w-[1240px] text-[clamp(26px,3.25vw,52px)] leading-[1.24] font-medium tracking-[-.03em]">
        <span className="sweep">OKKALI A.Ş., Ankara merkezli; farklı sektörlerde uçtan uca çözüm üreten kurumsal bir yapıdır.</span>
      </motion.h2>
      <Reveal className="mt-[clamp(56px,7vw,112px)] grid items-end gap-x-[clamp(32px,6vw,96px)] gap-y-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h3 className="flex flex-wrap items-end gap-x-[clamp(16px,2vw,32px)] font-medium">
            <span className="-ml-[.04em] text-[clamp(168px,24vw,380px)] leading-[.78] tracking-[-.065em] text-bronze tabular-nums">25</span>
            <span className="text-[clamp(26px,2.7vw,44px)] leading-[1.1] tracking-[-.03em]">Yıllık<br />Tecrübe</span>
          </h3>
          <p className="mt-[clamp(20px,2.4vw,36px)] text-[17px] text-mist">Sahada kazanılmış birikim</p>
        </div>
        <div>
          {pillars.map(([title, note]) => (
            <div key={title} className="relative border-t border-line pt-5 pb-7 before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-bronze last:pb-0">
              <h3 className="text-xl font-medium tracking-[-.015em]">{title}</h3>
              <p className="mt-1.5 text-[15px] text-mist">{note}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
