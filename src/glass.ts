/**
 * Sıvı cam: kenarında arkasındaki görüntüyü mercek gibi büken yüzey.
 * Bükülme yalnız masaüstü Chrome/Edge'de çalışır; diğer tarayıcılarda CSS'teki buzlu cam ve parlak kenar kalır.
 * Kullanım: .glass sınıflı her öğe için mountGlass([...öğeler]) çağrılır, dönen işlev her şeyi kaldırır.
 */
const NS = 'http://www.w3.org/2000/svg'
const BEND = 46 // kenardaki en büyük kayma (px)
let serial = 0

/** Yuvarlak köşeli kutunun kenarına uzaklıktan yer değiştirme haritası üretir (kırmızı: x, yeşil: y). */
function lensMap(w: number, h: number, radius: number): string {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const image = ctx.createImageData(w, h)
  const r = Math.min(radius, w / 2, h / 2)
  const bezel = Math.min(18, h * 0.42)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2
      const qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r)
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy)
      const depth = r - len - Math.min(Math.max(qx, qy), 0)
      let nx = 0, ny = 0
      if (len > 0) { nx = (ox / len) * Math.sign(px); ny = (oy / len) * Math.sign(py) } else if (qx > qy) nx = Math.sign(px)
      else ny = Math.sign(py)
      const t = Math.max(0, 1 - Math.max(0, depth) / bezel)
      const bend = t * t * t
      const i = (y * w + x) * 4
      image.data[i] = 128 - nx * bend * 127
      image.data[i + 1] = 128 - ny * bend * 127
      image.data[i + 2] = 128
      image.data[i + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
  return canvas.toDataURL()
}

function make(name: string, attrs: Record<string, string | number>, parent: Element) {
  const el = document.createElementNS(NS, name)
  for (const key in attrs) el.setAttribute(key, String(attrs[key]))
  parent.appendChild(el)
  return el
}

export function mountGlass(items: HTMLElement[]): () => void {
  const canBend = /Chrome\//.test(navigator.userAgent) && matchMedia('(hover: hover) and (pointer: fine)').matches
    && !matchMedia('(prefers-reduced-transparency: reduce)').matches
  const undo: (() => void)[] = []

  if (canBend) {
    const svg = document.createElementNS(NS, 'svg')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden')
    document.body.appendChild(svg)
    undo.push(() => svg.remove())
    const seen = new Map<Element, string>()
    const fit = (el: HTMLElement) => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight)
      if (!w || !h || seen.get(el) === w + 'x' + h) return
      seen.set(el, w + 'x' + h)
      const map = lensMap(w, h, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0)
      if (!map) return
      const id = 'cam' + ++serial // yeni kimlik: tarayıcı eski boyutun süzgecini önbellekten kullanmasın
      svg.querySelector('#' + el.dataset.lens)?.remove()
      const filter = make('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }, svg)
      make('feImage', { href: map, x: 0, y: 0, width: w, height: h, result: 'm', preserveAspectRatio: 'none' }, filter)
      make('feDisplacementMap', { in: 'SourceGraphic', in2: 'm', scale: BEND, xChannelSelector: 'R', yChannelSelector: 'G' }, filter)
      el.dataset.lens = id
      el.style.setProperty('--lens', `url(#${id})`)
    }
    const sizes = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target as HTMLElement)))
    items.forEach((el) => sizes.observe(el))
    undo.push(() => { sizes.disconnect(); items.forEach((el) => { el.style.removeProperty('--lens'); delete el.dataset.lens }) })
  }

  // Kenardaki ışık, fareyi ve kaydırmayı izleyerek hafifçe döner.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let raf = 0, x = 0.5
    const paint = () => {
      raf = 0
      const angle = (120 + (x - 0.5) * 90 + scrollY * 0.05).toFixed(1) + 'deg'
      items.forEach((el) => el.style.setProperty('--ga', angle))
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint) }
    const move = (e: PointerEvent) => { x = e.clientX / innerWidth; queue() }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('scroll', queue, { passive: true })
    undo.push(() => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('scroll', queue) })
  }
  return () => undo.forEach((f) => f())
}
