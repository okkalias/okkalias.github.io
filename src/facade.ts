/**
 * Canlı cephe: ana görseldeki dalgalı cephenin gerçek zamanlı 3B hâli (WebGL2, kütüphanesiz).
 * Geometri ve kamera hero.webp ile aynıdır; görselin üstüne oturur. WebGL yoksa ya da cihaz
 * yetişemezse tuval gizli kalır, sabit görsel görünür.
 */
const WAVE = `
uniform float uT; uniform vec4 uM;
float wave(float u, float z) {
  float a = 6. * sin(u * .055 + z * .045 + uT * .16) + 3.2 * sin(u * .115 - z * .075 + 1.3 - uT * .23) + .9 * sin(u * .06 + z * .16 - uT * .31) * smoothstep(0., 6., uT);
  vec2 d = vec2(u - uM.x, z - uM.y) / vec2(15., 11.);
  return a - uM.w * 2.4 * exp(-dot(d, d));
}`
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a; // u, derinlik (0 ön, 1 arka), z payı, yüz
uniform mat4 uP;
out vec3 vP; out vec4 vA; out float vS;
${WAVE}
void main() {
  float r = float(gl_InstanceID), z = r * 1.55 - 4., dp = 1.5 + .7 * sin(r * .5), k = a.w > 2.5 ? .8 : 0.;
  float y = wave(a.x, z + k);
  vS = (wave(a.x + .5, z + k) - y) * 2.;
  y += a.w > 2.5 ? .75 : mix(-dp, .6, a.y);
  vP = vec3(a.x, y, z + a.z); vA = vec4(a.yzw, (1. - a.y) * (dp + .6));
  gl_Position = uP * vec4(vP, 1.);
}`
const FS = `#version 300 es
precision highp float;
in vec3 vP; in vec4 vA; in float vS; out vec4 o;
uniform float uT; uniform vec4 uM; uniform vec3 uC;
float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
vec3 glow(vec2 q) {
  vec2 p = q * vec2(.042, .062) + vec2(3.7 + uT * .012, 8.2 - uT * .009);
  float g = smoothstep(.40, .80, n(p) * .72 + n(p * 2.1 + 5.) * .28);
  vec2 d = (q - uM.xy) / vec2(15., 10.);
  return vec3(1., .50, .215) * (.006 + .40 * g + 1.25 * uM.z * exp(-dot(d, d)));
}
vec3 tone(vec3 c) { c *= 1.25; c = c * (1. + c * .2) / (1. + c); c = pow(c, vec3(1. / 2.2)); c = mix(c, c * c * (3. - 2. * c), .55); return mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.22); }
void main() {
  vec3 c; float f = vA.z;
  vec2 q = vec2(vP.x, vP.z);
  vec3 cool = vec3(.60, .72, 1.) * .56, warm = vec3(1., .60, .36);
  if (f > 2.5) c = glow(q);
  else {
    vec3 N = normalize(vec3(vS, -1., 0.));
    float l = max(dot(N, normalize(vec3(-.58, -.70, .42))), 0.), w = max(dot(N, normalize(vec3(.86, -.48, 0.))), 0.);
    vec2 d = (q - uM.xy) / vec2(17., 12.); float m = uM.z * exp(-dot(d, d));
    vec3 g = glow(q + vec2(0., f < .5 ? -.7 : .7));
    if (f < .5) { // alt yüz: arkadan sızan ışık ve alttaki kanattan yansıma
      float x = vA.w; c = g * (.62 * (1. - x / sqrt(x * x + 1.9)) + .16) + (cool * (.05 + .15 * l) + warm * .10 * w) * mix(1., .18, vA.x) + warm * .012;
    } else if (f < 1.5) c = cool * (.07 + .50 * l) + warm * (.02 + .26 * w) + g * .05 + warm * m * .16; // ön kenar
    else { float x = vA.w; c = cool * .85 * smoothstep(2.4, .2, x) * .75 + g * (.55 * (1. - x / sqrt(x * x + 1.9)) + .05); } // üst yüz
  }
  float far = smoothstep(60., 150., distance(vP, uC));
  c = mix(c, vec3(.012, .016, .028), far * .35);
  o = vec4(tone(c) + (h(gl_FragCoord.xy) - .5) / 255., 1.);
}`
const SKY_VS = `#version 300 es
void main() { vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(p, .9999, 1.); }`
const SKY_FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 uR;
void main() { float y = gl_FragCoord.y / uR.y; vec3 c = mix(vec3(.115, .098, .125), vec3(.055, .078, .125), smoothstep(0., .34, y)); c = mix(c, vec3(.004, .016, .042), smoothstep(.25, 1., y));
  o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.); }`

const CAM = [-26, -44, 6], AT = [8, 0, 33], ROWS = 50
const norm = (v: number[]) => { const l = Math.hypot(...v); return v.map((x) => x / l) }
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const FWD = norm(AT.map((x, i) => x - CAM[i])), RIGHT = norm(cross(FWD, [0, 0, 1])), UP = cross(RIGHT, FWD), LENS = 24 / 18

export function mountFacade(canvas: HTMLCanvasElement, img: HTMLImageElement): () => void {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
  if (!gl) return () => {}
  const make = (vs: string, fs: string) => {
    const p = gl.createProgram()!
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x) }
    gl.linkProgram(p)
    return p
  }
  const main = make(VS, FS), sky = make(SKY_VS, SKY_FS)
  if (!gl.getProgramParameter(main, gl.LINK_STATUS) || !gl.getProgramParameter(sky, gl.LINK_STATUS)) return () => {}

  // Tek kanadın kesiti; 50 kat için aynı ağ tekrar çizilir
  const seg = matchMedia('(min-width: 64rem)').matches ? 260 : 170
  const strips = [[0, 0, 1, 0.1, 0], [0, 0.16, 0, 0, 1], [1, 0.26, 0, 0.16, 2], [0, 0.2, 0, 1.6, 3]]
  const v: number[] = [], ix: number[] = []
  for (const [s0, z0, s1, z1, face] of strips) {
    const base = v.length / 4
    for (let i = 0; i <= seg; i++) { const u = -95 + (190 * i) / seg; v.push(u, s0, z0, face, u, s1, z1, face) }
    for (let i = 0; i < seg; i++) { const q = base + i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2) }
  }
  const vao = gl.createVertexArray(), empty = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW)
  const U = (n: string) => gl.getUniformLocation(main, n)
  const uP = U('uP'), uT = U('uT'), uM = U('uM'), uC = U('uC'), uR = gl.getUniformLocation(sky, 'uR')
  gl.enable(gl.DEPTH_TEST)

  // Görselle aynı kırpma (object-fit: cover)
  let quality = 1, fit = [1, 1, 0, 0]
  const size = () => {
    const W = canvas.clientWidth, H = canvas.clientHeight
    if (!W || !H) return
    const dpr = Math.min(devicePixelRatio || 1, 2) * quality, k = Math.min(1, Math.sqrt(2.8e6 / (W * H * dpr * dpr)))
    canvas.width = Math.round(W * dpr * k); canvas.height = Math.round(H * dpr * k)
    const [px, py] = getComputedStyle(img).objectPosition.split(' ').map((x) => parseFloat(x) / 100)
    const w = Math.max(W, H * 1.6), h = w / 1.6
    fit = [w / W, h / H, (2 * (W - w) * px + w) / W - 1, 1 - (2 * (H - h) * py + h) / H]
  }

  let raf = 0, t = 0, last = 0, seen = true, shown = false, slow = 0, count = 0
  let hover = 0, px = 0, py = 0, mx = 0, mz = 28, power = 0.5, bulge = 0, cx = 0, cy = 0
  const move = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    const r = canvas.getBoundingClientRect()
    hover = e.clientY < r.bottom ? 1 : 0
    px = ((e.clientX - r.left) / r.width) * 2 - 1; py = 1 - ((e.clientY - r.top) / r.height) * 2
  }
  const leave = () => { hover = 0 }

  const draw = (now: number) => {
    raf = requestAnimationFrame(draw)
    const gap = now - last, dt = Math.min(0.05, gap / 1000); last = now
    t += dt
    // Cihaz yetişemiyorsa önce çözünürlük düşer, sonra hareket durur
    if (++count > 30 && gap < 400) { slow += gap > 34 ? 1 : -0.5; slow = Math.max(0, slow); if (slow > 45) { slow = 0; count = 0; if (quality > 0.6) { quality *= 0.75; size() } else { cancelAnimationFrame(raf); raf = 0; dead = true; return } } }

    // İmlecin cephede denk geldiği nokta; imleç yoksa ışık kendi kendine yavaşça gezer
    let gx = 6 + 26 * Math.sin(t * 0.21), gz = 27 + 13 * Math.sin(t * 0.33 + 0.8)
    if (hover) {
      const nx = (px - fit[2]) / fit[0] / LENS, ny = (py - fit[3]) / fit[1] / (LENS * 1.6)
      const d = FWD.map((f, i) => f + RIGHT[i] * nx + UP[i] * ny), s = (-2 - CAM[1]) / Math.max(0.15, d[1])
      gx = Math.max(-70, Math.min(80, CAM[0] + d[0] * s)); gz = Math.max(-4, Math.min(74, CAM[2] + d[2] * s))
    }
    const e = 1 - Math.exp(-dt * (hover ? 3.2 : 1.1)), slowE = 1 - Math.exp(-dt * 1.6)
    mx += (gx - mx) * e; mz += (gz - mz) * e
    power += ((hover ? 1 : 0.55) - power) * slowE; bulge += (hover - bulge) * slowE
    cx += ((hover ? px : 0) - cx) * slowE; cy += ((hover ? py : 0) - cy) * slowE

    // Kamera imleçle çok hafif kayar
    const C = [CAM[0] + cx * 1.6, CAM[1], CAM[2] + cy * 0.9]
    const f = norm(AT.map((x, i) => x - C[i])), r = norm(cross(f, [0, 0, 1])), u = cross(r, f)
    const X = LENS * fit[0], Y = LENS * 1.6 * fit[1], N = 1, F = 400, A = (F + N) / (F - N), B = (-2 * F * N) / (F - N)
    const rows = [[...r, -dot(r, C)], [...u, -dot(u, C)], [...f, -dot(f, C)]]
    const P = new Float32Array(16)
    for (let c = 0; c < 4; c++) {
      const w = rows[2][c]
      P[c * 4] = rows[0][c] * X + w * fit[2]; P[c * 4 + 1] = rows[1][c] * Y + w * fit[3]
      P[c * 4 + 2] = w * A + (c === 3 ? B : 0); P[c * 4 + 3] = w
    }
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.DEPTH_BUFFER_BIT)
    gl.useProgram(main); gl.bindVertexArray(vao)
    gl.uniformMatrix4fv(uP, false, P); gl.uniform1f(uT, t); gl.uniform4f(uM, mx, mz, power, bulge); gl.uniform3f(uC, C[0], C[1], C[2])
    gl.drawElementsInstanced(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0, ROWS)
    gl.useProgram(sky); gl.bindVertexArray(empty); gl.uniform2f(uR, canvas.width, canvas.height)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (!shown) { shown = true; canvas.style.opacity = '1' }
  }
  let dead = false
  const play = () => {
    const on = seen && !document.hidden && !dead
    if (on && !raf) { last = performance.now(); count = 0; raf = requestAnimationFrame(draw) }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0 }
  }
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() })
  const ro = new ResizeObserver(size)
  const lost = (e: Event) => { e.preventDefault(); dead = true; play(); canvas.style.opacity = '0' }
  io.observe(canvas); ro.observe(canvas); size()
  addEventListener('pointermove', move, { passive: true }); document.documentElement.addEventListener('pointerleave', leave)
  document.addEventListener('visibilitychange', play); canvas.addEventListener('webglcontextlost', lost)
  play()
  return () => {
    seen = false; play(); io.disconnect(); ro.disconnect(); canvas.style.opacity = '0'
    removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave)
    document.removeEventListener('visibilitychange', play); canvas.removeEventListener('webglcontextlost', lost)
  }
}
