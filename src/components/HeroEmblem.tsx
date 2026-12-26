import type { CSSProperties } from 'react'
import { introDelay } from './Intro'
import { Logo } from './Logo'

const KOL = 'M655 162L702 208L460 449L704 692L659 740L369 449Z'

/** Girişteki büyük amblem: gri zemin, ortadaki kol altın. Animasyonu index.css içinde (.herokol). */
export function HeroEmblem() {
  return (
    <Logo fill="url(#kol-gri)" stroke="url(#kol-kenar)" style={{ '--d': `${introDelay}s` } as CSSProperties} className="herokol absolute top-[72px] right-[-34vw] w-[122vw] max-w-none overflow-visible lg:top-[-7svh] lg:right-[-5vw] lg:h-[112svh] lg:w-auto">
      <defs>
        <linearGradient id="kol-gri" gradientUnits="userSpaceOnUse" x1="620" y1="90" x2="380" y2="800">
          <stop offset="0" stopColor="#F4F4F5" stopOpacity=".17" /><stop offset=".55" stopColor="#F4F4F5" stopOpacity=".06" /><stop offset="1" stopColor="#F4F4F5" stopOpacity=".01" />
        </linearGradient>
        <linearGradient id="kol-kenar" gradientUnits="userSpaceOnUse" x1="620" y1="90" x2="380" y2="800">
          <stop offset="0" stopColor="#F4F4F5" stopOpacity=".5" /><stop offset=".6" stopColor="#F4F4F5" stopOpacity=".12" /><stop offset="1" stopColor="#F4F4F5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="kol-altin" gradientUnits="userSpaceOnUse" x1="690" y1="160" x2="520" y2="740">
          <stop offset="0" stopColor="#D9BD93" /><stop offset=".5" stopColor="#A98A5F" stopOpacity=".8" /><stop offset="1" stopColor="#6B5539" stopOpacity=".25" />
        </linearGradient>
        <linearGradient id="kol-isik" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3DC" stopOpacity="0" /><stop offset=".5" stopColor="#FFF3DC" stopOpacity=".55" /><stop offset="1" stopColor="#FFF3DC" stopOpacity="0" />
        </linearGradient>
        <clipPath id="kol-kirp"><path d={KOL} /></clipPath>
        <mask id="kol-ac" maskUnits="userSpaceOnUse" x="300" y="100" width="460" height="700">
          <path className="kolyol" pathLength={1} d="M730 135L414 449L735 770" fill="none" stroke="#fff" strokeWidth="120" />
        </mask>
      </defs>
      {/* Altın kol: maske çizgisi boyunca açılır, sonra üstünden ara sıra ışık geçer */}
      <g mask="url(#kol-ac)">
        <path d={KOL} fill="url(#kol-altin)" stroke="#E2C9A2" strokeOpacity=".5" />
        <g clipPath="url(#kol-kirp)"><rect className="kolisik" x="350" y="-140" width="370" height="260" fill="url(#kol-isik)" stroke="none" /></g>
      </g>
    </Logo>
  )
}
