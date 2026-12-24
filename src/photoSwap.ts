/**
 * Fotoğraf geçişi: yeni fotoğraf, kaydırma yönünden gelen tek ve yumuşak kenarlı bir perdeyle belirir.
 * Geçiş sürerken yeni bir seçim gelirse süren geçiş hızlanır, sonra son seçilene geçilir.
 */
const MS = 1100, FEATHER = 55

export function createPhotoSwap(images: () => HTMLElement[]) {
  let shown = 0, target = 0, raf = 0
  const mask = (el: HTMLElement, v: string) => { el.style.setProperty('-webkit-mask-image', v); el.style.setProperty('mask-image', v) }
  const rest = (els: HTMLElement[]) => els.forEach((el, i) => { el.style.visibility = i === shown ? 'visible' : 'hidden'; el.style.zIndex = '0'; el.style.transform = ''; mask(el, '') })
  const run = () => {
    const els = images(), next = target, el = els[next], dir = next > shown ? 1 : -1
    if (!el) return
    let p = 0, last = performance.now()
    const paint = () => {
      const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2, a = e * (100 + FEATHER)
      mask(el, `linear-gradient(to ${dir > 0 ? 'top' : 'bottom'}, #000 ${(a - FEATHER).toFixed(1)}%, transparent ${a.toFixed(1)}%)`)
      el.style.transform = `translateY(${(dir * 1.6 * (1 - e)).toFixed(3)}%) scale(${(1 + 0.045 * (1 - e)).toFixed(4)})`
    }
    paint(); el.style.zIndex = '1'; el.style.visibility = 'visible'
    const step = (now: number) => {
      p += Math.min(48, now - last) / (target === next ? MS : MS / 2.6); last = now
      if (p >= 1) { raf = 0; shown = next; rest(els); if (target !== shown) run(); return }
      paint(); raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  }
  return {
    show(i: number, instant = false) {
      target = i
      if (instant) { cancelAnimationFrame(raf); raf = 0; shown = i; rest(images()) } else if (!raf && target !== shown) run()
    },
    stop() { cancelAnimationFrame(raf); raf = 0 },
  }
}
