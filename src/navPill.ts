/** Menüdeki cam vurgu: üzerine gelinen, yoksa bulunulan bölümün bağlantısının altına kayar. */
export function mountNavPill(nav: HTMLElement): () => void {
  const pill = nav.querySelector<HTMLElement>('[data-pill]')
  if (!pill) return () => {}
  let hover: HTMLElement | null = null
  let shown = false
  const place = () => {
    const on = hover ?? nav.querySelector<HTMLElement>('.nl[aria-current]')
    if (!on || !on.offsetWidth) { pill.style.opacity = '0'; shown = false; return }
    if (!shown) pill.style.transition = 'opacity .35s' // ilk görünüşte uzaktan kaymasın
    pill.style.width = on.offsetWidth + 'px'
    pill.style.transform = `translateX(${on.offsetLeft}px)`
    if (!shown) { void pill.offsetWidth; pill.style.transition = '' }
    pill.style.opacity = '1'
    shown = true
  }
  const find = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>('.nl')
  const enter = (e: Event) => { hover = find(e); place() }
  const leave = () => { hover = null; place() }
  nav.addEventListener('pointerover', enter)
  nav.addEventListener('pointerleave', leave)
  const marks = new MutationObserver(place)
  marks.observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] })
  const size = new ResizeObserver(place) // yazı tipi geç yüklenince de yerini bulur
  size.observe(nav)
  place()
  return () => { nav.removeEventListener('pointerover', enter); nav.removeEventListener('pointerleave', leave); marks.disconnect(); size.disconnect() }
}
