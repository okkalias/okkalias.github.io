import type { ReactNode } from 'react'
import { contact } from '../data/areas'
import { Logo } from './Logo'
import { Reveal } from './motion'

function Way({ href, title, action, children }: { href: string; title: string; action: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a href={href} {...(external && { target: '_blank', rel: 'noopener' })} className="group relative flex items-end justify-between gap-6 border-t border-line pt-5 pb-1 before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-bronze before:transition-[width] before:duration-700 hover:before:w-full">
      <span><span className="block text-sm text-mist">{title}</span><span className="mt-1.5 block text-[19px] font-medium">{children}</span></span>
      <span className="text-sm whitespace-nowrap text-bronze">{action}</span>
    </a>
  )
}

export function Contact() {
  return (
    <section id="iletisim">
      <div className="shell py-[clamp(80px,9vw,144px)]">
        <Reveal><h2 className="text-[clamp(26px,3.25vw,52px)] leading-[1.2] font-medium tracking-[-.03em]">Bizimle iletişime geçin.</h2></Reveal>
        <Reveal>
          <a href={contact.phoneHref} aria-label={`Bizi arayın: ${contact.phone}`} className="-ml-[.04em] mt-[clamp(20px,2.6vw,40px)] block text-[clamp(35px,7.6vw,120px)] leading-none font-semibold tracking-[.015em] [word-spacing:.1em] whitespace-nowrap tabular-nums transition-colors duration-500 hover:text-bronze">{contact.phone}</a>
        </Reveal>
        <Reveal className={`mt-[clamp(48px,6vw,96px)] grid gap-x-[clamp(24px,3vw,48px)] gap-y-9 ${contact.email ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
          {contact.email && <Way href={`mailto:${contact.email}`} title="E-posta" action="Yaz">{contact.email}</Way>}
          <Way href={contact.instagram.url} title="Instagram" action="Takip edin">{contact.instagram.handle}</Way>
          <Way href={contact.directions} title="Şirket merkezi" action="Yol tarifi">Yenimahalle / Ankara</Way>
        </Reveal>
      </div>
      <footer className="flex flex-wrap items-center justify-center gap-3.5 border-t border-line px-5 py-7 text-sm text-mist"><Logo className="w-[30px]" />© 2026 OKKALI A.Ş. — Tüm hakları saklıdır.</footer>
    </section>
  )
}
