import * as THREE from 'three'
import { seeded } from './geometry.js'
import { LOGO_PATHS, LOGO_VIEWBOX } from '../data/logo.js'

function canvas(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  return c
}

function toTexture(c, { color = true, repeat } = {}) {
  const t = new THREE.CanvasTexture(c)
  if (color) t.colorSpace = THREE.SRGBColorSpace
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(...repeat)
  }
  t.anisotropy = 8
  return t
}

function grain(ctx, x, y, w, h, base, rnd, strength = 1) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.fillStyle = base
  ctx.fillRect(x, y, w, h)
  const lines = Math.round(h * 0.55)
  for (let i = 0; i < lines; i++) {
    const yy = y + rnd() * h
    const amp = 1 + rnd() * 5
    const phase = rnd() * 6.28
    // Frecuencias enteras: la textura se repite sin costura en X.
    const f = 1 + Math.floor(rnd() * 2)
    ctx.strokeStyle = rnd() > 0.45 ? `rgba(48,24,10,${(0.05 + rnd() * 0.2) * strength})` : `rgba(255,214,160,${(0.03 + rnd() * 0.1) * strength})`
    ctx.lineWidth = 0.6 + rnd() * 2
    ctx.beginPath()
    for (let s = 0; s <= 32; s++) {
      const t = s / 32
      const px = x + t * w
      const py = yy + Math.sin(t * 6.283 * f + phase) * amp
      s ? ctx.lineTo(px, py) : ctx.moveTo(px, py)
    }
    ctx.stroke()
  }
  ctx.restore()
}

export function woodTexture(size, base = '#A66E38', seed = 4) {
  const rnd = seeded(seed)
  return toTexture(canvas(size, size, (ctx, w, h) => grain(ctx, 0, 0, w, h, base, rnd)), { repeat: [0.9, 1.6] })
}

export function floorTexture(size) {
  const rnd = seeded(11)
  const tones = ['#7a4e2a', '#6d4524', '#83552f', '#664020', '#754a28']
  return toTexture(
    canvas(size, size, (ctx, w, h) => {
      const rows = 8
      const rh = h / rows
      for (let r = 0; r < rows; r++) {
        const cut = rnd() * w
        const tone = () => tones[Math.floor(rnd() * tones.length)]
        const a = tone()
        grain(ctx, 0, r * rh, cut, rh, a, rnd, 0.8)
        grain(ctx, cut, r * rh, w - cut, rh, tone(), rnd, 0.8)
        ctx.fillStyle = 'rgba(20,9,4,.75)'
        ctx.fillRect(0, r * rh, w, 2)
        ctx.fillRect(cut, r * rh, 2, rh)
      }
    }),
    { repeat: [1, 1] },
  )
}

/** Enlucido irregular para relieve y rugosidad de paredes. */
export function plasterTexture(size) {
  const rnd = seeded(8)
  return toTexture(
    canvas(size, size, (ctx, w, h) => {
      ctx.fillStyle = '#8a8a8a'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 900; i++) {
        const r = 6 + rnd() * 46
        const x = rnd() * w
        const y = rnd() * h
        const v = rnd() > 0.5 ? 255 : 0
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, `rgba(${v},${v},${v},.09)`)
        g.addColorStop(1, `rgba(${v},${v},${v},0)`)
        ctx.fillStyle = g
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
      }
    }),
    { color: false, repeat: [0.5, 0.5] },
  )
}

export function latteTexture(size = 512) {
  return toTexture(
    canvas(size, size, (ctx, s) => {
      const c = s / 2
      const bg = ctx.createRadialGradient(c, c, s * 0.1, c, c, s * 0.5)
      bg.addColorStop(0, '#a8642d')
      bg.addColorStop(0.72, '#8f4f20')
      bg.addColorStop(0.93, '#6a3512')
      bg.addColorStop(1, '#4a230c')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, s, s)
      ctx.filter = `blur(${s / 420}px)`
      ctx.lineCap = 'round'
      const u = s / 512
      ctx.translate(c, 0)
      // Roseta: hojas abiertas hacia arriba, con el trazo final que las une.
      const n = 9
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1)
        const y = (418 - t * 236) * u
        const half = (Math.sin((0.2 + t * 0.66) * Math.PI) * 158 + 8) * u
        const rise = (62 + 26 * (1 - t)) * u
        for (const side of [-1, 1]) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.bezierCurveTo(side * half * 0.5, y - 2 * u, side * half * 0.96, y - rise * 0.42, side * half, y - rise)
          ctx.bezierCurveTo(side * half * 0.86, y - rise * 0.62, side * half * 0.42, y - 21 * u, 0, y - 17 * u)
          ctx.closePath()
          ctx.fillStyle = '#F7EAD2'
          ctx.fill()
        }
      }
      ctx.fillStyle = '#F7EAD2'
      ctx.beginPath()
      const top = 98 * u
      ctx.moveTo(0, 196 * u)
      ctx.bezierCurveTo(-70 * u, 150 * u, -58 * u, top - 12 * u, -24 * u, top)
      ctx.quadraticCurveTo(-6 * u, top + 4 * u, 0, top + 20 * u)
      ctx.quadraticCurveTo(6 * u, top + 4 * u, 24 * u, top)
      ctx.bezierCurveTo(58 * u, top - 12 * u, 70 * u, 150 * u, 0, 196 * u)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(-5 * u, 180 * u)
      ctx.lineTo(5 * u, 180 * u)
      ctx.lineTo(1.5 * u, 446 * u)
      ctx.lineTo(-1.5 * u, 446 * u)
      ctx.fill()
    }),
  )
}

export function glowTexture() {
  return toTexture(
    canvas(128, 128, (ctx) => {
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      g.addColorStop(0, 'rgba(255,255,255,1)')
      g.addColorStop(0.18, 'rgba(255,255,255,.42)')
      g.addColorStop(0.48, 'rgba(255,255,255,.1)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 128, 128)
    }),
  )
}

/** Oclusión de contacto suave, usada bajo los muebles. */
export function shadowTexture() {
  return toTexture(
    canvas(128, 128, (ctx) => {
      const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64)
      g.addColorStop(0, 'rgba(0,0,0,.85)')
      g.addColorStop(0.55, 'rgba(0,0,0,.42)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 128, 128)
    }),
  )
}

export function logoTexture(color = '#F7EFE2') {
  const [vx, vy, vw, vh] = LOGO_VIEWBOX.split(' ').map(Number)
  return toTexture(
    canvas(768, Math.round((768 * vh) / vw), (ctx, w) => {
      const s = w / vw
      ctx.scale(s, s)
      ctx.translate(-vx, -vy)
      ctx.fillStyle = color
      Object.values(LOGO_PATHS).forEach((d) => ctx.fill(new Path2D(d), 'evenodd'))
    }),
  )
}

function bean(ctx, x, y, r, a, fill, line) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(a)
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.ellipse(0, 0, r, r * 0.68, 0, 0, 6.3)
  ctx.fill()
  ctx.strokeStyle = line
  ctx.lineWidth = r * 0.13
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(-r * 0.86, 0)
  ctx.bezierCurveTo(-r * 0.3, -r * 0.36, r * 0.3, r * 0.36, r * 0.86, 0)
  ctx.stroke()
  ctx.restore()
}

function leaf(ctx, x, y, len, a, fill, vein) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(a)
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.bezierCurveTo(len * 0.25, -len * 0.34, len * 0.7, -len * 0.3, len, 0)
  ctx.bezierCurveTo(len * 0.7, len * 0.3, len * 0.25, len * 0.34, 0, 0)
  ctx.fill()
  ctx.strokeStyle = vein
  ctx.lineWidth = len * 0.018
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(len * 0.94, 0)
  for (let i = 1; i < 6; i++) {
    const t = i / 6.4
    const h = Math.sin(t * 3.14) * len * 0.19
    ctx.moveTo(len * t, 0)
    ctx.quadraticCurveTo(len * (t + 0.06), -h * 0.6, len * (t + 0.12), -h)
    ctx.moveTo(len * t, 0)
    ctx.quadraticCurveTo(len * (t + 0.06), h * 0.6, len * (t + 0.12), h)
  }
  ctx.stroke()
  ctx.restore()
}

/** Mural: del cafetal a la taza. Ilustración propia, no reproduce una obra del local. */
export function muralTexture(w = 2048) {
  const rnd = seeded(23)
  return toTexture(
    canvas(w, w * 0.36, (ctx, W, H) => {
      const k = W / 2048
      ctx.scale(k, k)
      const h = H / k
      const sky = ctx.createLinearGradient(0, 0, 0, h)
      sky.addColorStop(0, '#d9a05a')
      sky.addColorStop(1, '#b87a3e')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, 2048, h)
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = ['#e0ac64', '#e8b767', '#F0BC5E', '#F5C56A'][i]
        ctx.beginPath()
        ctx.arc(1240, 440, 400 - i * 74, 0, 6.3)
        ctx.fill()
      }
      const hills = [
        ['#9a6030', 470, 90, 1.3], ['#7a4823', 530, 76, 2.1], ['#4A7C44', 598, 52, 2.9], ['#2E5A36', 652, 38, 4.1], ['#241711', 706, 22, 5.3],
      ]
      hills.forEach(([color, y, amp, f], i) => {
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.moveTo(0, h)
        for (let x = 0; x <= 2048; x += 16) ctx.lineTo(x, y + Math.sin((x / 2048) * f * 6.28 + i * 1.9) * amp * 0.6 + Math.sin((x / 2048) * f * 13 + i) * amp * 0.18)
        ctx.lineTo(2048, h)
        ctx.fill()
      })
      // Hileras del cafetal
      ctx.strokeStyle = 'rgba(247,239,226,.2)'
      ctx.lineWidth = 4
      for (let i = 0; i < 9; i++) {
        ctx.beginPath()
        for (let x = 0; x <= 2048; x += 32) ctx.lineTo(x, 640 + i * 12 + Math.sin((x / 2048) * 18 + i * 0.25) * 11)
        ctx.stroke()
      }
      // Taza
      ctx.fillStyle = '#F7EFE2'
      ctx.beginPath()
      ctx.moveTo(1040, 330)
      ctx.bezierCurveTo(1050, 520, 1120, 590, 1240, 590)
      ctx.bezierCurveTo(1360, 590, 1430, 520, 1440, 330)
      ctx.fill()
      ctx.lineWidth = 30
      ctx.strokeStyle = '#F7EFE2'
      ctx.beginPath()
      ctx.arc(1446, 422, 66, -1.4, 1.75)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(1240, 604, 262, 24, 0, 0, 6.3)
      ctx.fill()
      ctx.fillStyle = '#5b3016'
      ctx.beginPath()
      ctx.ellipse(1240, 332, 200, 38, 0, 0, 6.3)
      ctx.fill()
      ctx.fillStyle = '#A66E38'
      ctx.beginPath()
      ctx.ellipse(1240, 337, 176, 28, 0, 0, 6.3)
      ctx.fill()
      ctx.strokeStyle = 'rgba(247,239,226,.88)'
      ctx.lineCap = 'round'
      ;[[-76, 15], [0, 20], [76, 15]].forEach(([dx, lw], i) => {
        ctx.lineWidth = lw
        ctx.beginPath()
        ctx.moveTo(1240 + dx, 276)
        ctx.bezierCurveTo(1190 + dx, 212, 1294 + dx, 166, 1240 + dx, 92 - (i === 1 ? 44 : 0))
        ctx.stroke()
      })
      // Ramas de café
      const branch = (x0, y0, dir, len, tilt) => {
        ctx.save()
        ctx.translate(x0, y0)
        ctx.scale(dir, 1)
        ctx.rotate(tilt)
        ctx.strokeStyle = '#3a2114'
        ctx.lineWidth = 13
        ctx.beginPath()
        ctx.moveTo(-30, 0)
        ctx.quadraticCurveTo(len * 0.5, -46, len, 0)
        ctx.stroke()
        const nodes = 6
        for (let i = 0; i < nodes; i++) {
          const t = (i + 0.4) / nodes
          const x = t * len
          const y = -92 * t * (1 - t)
          const L = 208 - t * 62
          leaf(ctx, x, y, L, -1.02 + t * 0.35, i % 2 ? '#2E5A36' : '#3b6a3d', 'rgba(247,239,226,.42)')
          leaf(ctx, x, y, L, 1.0 - t * 0.35, i % 2 ? '#4A7C44' : '#2E5A36', 'rgba(247,239,226,.42)')
        }
        for (let i = 0; i < nodes; i++) {
          const t = (i + 0.4) / nodes
          const x = t * len
          const y = -92 * t * (1 - t)
          for (let j = 0; j < 4; j++) {
            const cx = x + 20 + (j % 2) * 31 - 14
            const cy = y + 13 + (j > 1 ? 27 : 0) - 14
            ctx.fillStyle = ['#8f3d22', '#a94f28', '#7a2f1c'][(i + j) % 3]
            ctx.beginPath()
            ctx.arc(cx, cy, 19, 0, 6.3)
            ctx.fill()
            ctx.fillStyle = 'rgba(255,226,180,.45)'
            ctx.beginPath()
            ctx.arc(cx - 6, cy - 7, 5, 0, 6.3)
            ctx.fill()
          }
        }
        ctx.restore()
      }
      branch(0, 250, 1, 860, 0.1)
      branch(2048, 180, -1, 560, 0.2)
      for (let i = 0; i < 15; i++) bean(ctx, 90 + i * 136 + rnd() * 50, 672 + rnd() * 34, 23 + rnd() * 9, rnd() * 3, '#A66E38', '#241711')
      // Grano de muro para integrarlo con la pared
      for (let i = 0; i < 6000; i++) {
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,240,215,.05)' : 'rgba(40,20,8,.06)'
        ctx.fillRect(rnd() * 2048, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 5)
      }
    }),
  )
}
