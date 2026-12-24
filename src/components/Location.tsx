import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, type CSSProperties } from 'react'
import { contact } from '../data/areas'

export function Location() {
  const section = useRef<HTMLElement>(null)
  const map = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const seen = useInView(map, { once: true, amount: 0.3 })

  // Kroki ekrana girince bir kez, kendiliğinden çizilir
  useEffect(() => {
    const set = (v: number) => section.current?.style.setProperty('--q', String(v))
    if (reduce) return set(1)
    if (!seen) return
    const run = animate(0, 1, { duration: 2.4, ease: [0.45, 0, 0.3, 1], onUpdate: set })
    return () => run.stop()
  }, [seen, reduce])

  return (
    <section ref={section} id="konum" style={{ '--q': 0 } as CSSProperties} className="border-t border-line">
      <div className="shell grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-12 py-[clamp(80px,8vw,128px)] lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="text-[clamp(36px,4.2vw,68px)] leading-[1.08] font-medium tracking-[-.04em]">Yuvaköy, Yenimahalle</h2>
          <address className="mt-5 max-w-[420px] text-[17px] text-pretty text-mist not-italic">{contact.address}</address>
          <a href={contact.directions} target="_blank" rel="noopener" className="mt-7 inline-block rounded-[6px] border border-paper/30 px-7 py-[13px] text-[15px] font-medium transition-colors duration-400 hover:border-bronze hover:text-bronze">Yol tarifi al</a>
        </div>
        <div ref={map} className="min-w-0">
          <Map />
        </div>
      </div>
    </section>
  )
}

/** Elle çizilmiş şematik kroki; ölçekli harita değildir. Çizim sırası index.css içinde --q ile belirlenir. */
function Map() {
  return (
    <svg role="img" aria-label="OKKALI A.Ş. konum krokisi: Şehit Kaymakam Muhammed Fatih Safitürk Bulvarı üzerinde, Ankara Çevre Yolu’nun güneyinde" viewBox="450 150 660 520" preserveAspectRatio="xMidYMid slice" className="block aspect-[3/4] w-full rounded-[2px] bg-panel lg:aspect-[660/520] lg:max-h-[74vh]">
      <defs><path id="bulvar" d="M560 737L706 484C738 428 752 395 752 330V120" /></defs><g className="mz"><g className="mr m1" fill="none" stroke="#222228" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M560 150V205" pathLength="1" /><path d="M620 340H700Q752 340 752 340" pathLength="1" /><path d="M500 330V560" pathLength="1" /><path d="M500 420H690" pathLength="1" /><path d="M590 330V500" pathLength="1" /><path d="M830 300V460" pathLength="1" /><path d="M830 380H980" pathLength="1" /><path d="M980 330V600" pathLength="1" /><path d="M830 460V600" pathLength="1" /><path d="M900 460V600" pathLength="1" /><path d="M764 530H980" pathLength="1" /><path d="M1050 330V600" pathLength="1" /><path d="M980 420H1110" pathLength="1" /><path d="M1050 510H1110" pathLength="1" /><path d="M450 480H590" pathLength="1" /></g>
      <g className="mr m2" fill="none" stroke="#33333A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M718 460H1110" pathLength="1" /><path d="M634 610H1110" pathLength="1" /><path d="M900 268V460" pathLength="1" /></g>
      <g className="mr m3" fill="none" stroke="#4A4A53" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"><path d="M430 205C590 238 640 236 752 236C900 236 1000 262 1130 306" pathLength="1" /></g>
      <g className="mr m4" fill="none" stroke="#C8A97E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="M752 120V330C752 395 738 428 706 484L560 737" pathLength="1" /></g>
      <g className="ml" fontSize="13.5" fontWeight="500"><text fill="#B4B4BC" x="900" y="228" transform="rotate(7 900 228)" textAnchor="middle">Ankara Çevre Yolu</text><text fill="#DCC29C" dy="-11"><textPath href="#bulvar" startOffset="84">Şehit Kaymakam Muhammed Fatih Safitürk Bulvarı</textPath></text></g>
      <g className="mp"><circle className="ping" cx="764" cy="460" r="34" fill="none" stroke="#C8A97E" strokeWidth="1.5" /><circle className="ping pb" cx="764" cy="460" r="34" fill="none" stroke="#C8A97E" strokeWidth="1.5" /><circle cx="764" cy="460" r="38" fill="#111114" /><svg x="734" y="430" width="60" height="60" viewBox="86 90 720 728" fill="#F4F4F5"><path fillRule="evenodd" d="M616 140L312 447L624 765A353.5 359.5 0 1 1 616 140ZM504 160L281 384V243A270 270 0 0 0 218 316V562A270 270 0 0 0 281 637V513L510 741A293 296 0 1 1 504 160Z" /><path d="M655 162L702 208L460 449L704 692L659 740L369 449Z" /><path fillRule="evenodd" d="M729 240A357 359.5 0 0 1 735 660L684 612L716 556L607 449L571 487L524 441ZM712 342L652 406L735 490A291 296 0 0 0 712 342Z" /></svg></g>
      </g>
    </svg>
  )
}
