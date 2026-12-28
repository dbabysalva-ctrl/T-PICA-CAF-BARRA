import { useMemo } from 'react'
import * as THREE from 'three'
import { box, cyl, lathe, merge, rbox, seeded, sphere, tube } from './geometry.js'
import { logoTexture } from './textures.js'

const BAR = { x0: -1.85, x1: 3.35, z: -4.35, depth: 0.7, h: 1.08 }
const TOP = BAR.h + 0.025

/** Máquina de espresso de dos grupos, centrada en x, apoyada sobre la barra. */
function espressoMachine(x, z) {
  const y = TOP
  const steel = [
    rbox(0.92, 0.2, 0.46, 0.05, x, y + 0.42, z - 0.02),
    rbox(0.96, 0.035, 0.5, 0.012, x, y + 0.535, z - 0.02),
    rbox(0.86, 0.05, 0.4, 0.02, x, y + 0.075, z + 0.02),
  ]
  const ink = [
    rbox(0.88, 0.3, 0.16, 0.03, x, y + 0.2, z - 0.17),
    ...[-0.38, 0.38].map((dx) => rbox(0.05, 0.3, 0.36, 0.02, x + dx, y + 0.2, z)),
    ...[-0.38, 0.38].flatMap((dx) => [-0.14, 0.16].map((dz) => cyl(0.022, 0.026, 0.05, x + dx, y + 0.025, z + dz, 12))),
    ...[-0.2, 0.2].map((dx) => cyl(0.015, 0.02, 0.17, x + dx, y + 0.262, z + 0.24, 12, [Math.PI / 2 - 0.12, 0, 0])),
    tube([[x - 0.47, y + 0.55, z - 0.2], [x - 0.47, y + 0.61, z - 0.2], [x + 0.47, y + 0.61, z - 0.2], [x + 0.47, y + 0.55, z - 0.2]], 0.007, 30, 6),
  ]
  const brass = [
    ...[-0.2, 0.2].flatMap((dx) => [cyl(0.052, 0.052, 0.07, x + dx, y + 0.305, z + 0.1, 24), cyl(0.042, 0.036, 0.034, x + dx, y + 0.258, z + 0.1, 24)]),
    ...[-0.32, 0, 0.32].map((dx) => cyl(0.028, 0.028, 0.02, x + dx, y + 0.42, z + 0.215, 20, [Math.PI / 2, 0, 0])),
    ...[-0.43, 0.43].map((dx) => tube([[x + dx, y + 0.42, z + 0.2], [x + dx, y + 0.38, z + 0.27], [x + dx * 1.02, y + 0.16, z + 0.27]], 0.007, 14, 6)),
  ]
  const cups = []
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) cups.push(cyl(0.036, 0.024, 0.055, x - 0.36 + i * 0.12, y + 0.58 + (i % 3 === 0 ? 0 : 0), z - 0.1 + j * 0.12, 16))
  return { steel, ink, brass, cups }
}

function grinder(x, z) {
  const y = TOP
  return {
    ink: [rbox(0.19, 0.3, 0.26, 0.03, x, y + 0.17, z), cyl(0.1, 0.11, 0.025, x, y + 0.0125, z, 24), cyl(0.03, 0.045, 0.07, x, y + 0.23, z + 0.15, 16), cyl(0.082, 0.082, 0.016, x, y + 0.555, z, 28)],
    steel: [cyl(0.055, 0.06, 0.05, x, y + 0.34, z, 28), box(0.09, 0.012, 0.09, x, y + 0.075, z + 0.16)],
    glass: [lathe([[0.045, 0], [0.08, 0.1], [0.08, 0.19]], x, y + 0.36, z, 28)],
    beans: [lathe([[0, 0], [0.042, 0.003], [0.072, 0.09], [0.074, 0.115], [0, 0.125]], x, y + 0.362, z, 24)],
  }
}

function chemex(x, z) {
  const y = TOP
  return {
    glass: [lathe([[0.001, 0.004], [0.068, 0.006], [0.074, 0.03], [0.022, 0.13], [0.024, 0.15], [0.066, 0.235]], x, y, z, 32)],
    coffee: [lathe([[0, 0.008], [0.064, 0.01], [0.069, 0.03], [0.05, 0.065], [0, 0.066]], x, y, z, 28)],
    oak: [cyl(0.032, 0.032, 0.05, x, y + 0.14, z, 20)],
  }
}

function v60(x, z) {
  const y = TOP
  return {
    ceramic: [lathe([[0.016, 0], [0.02, 0.012], [0.062, 0.075], [0.058, 0.075], [0.014, 0.012]], x, y + 0.142, z, 32), cyl(0.055, 0.055, 0.007, x, y + 0.142, z, 28)],
    glass: [lathe([[0.001, 0.003], [0.055, 0.005], [0.06, 0.03], [0.038, 0.12], [0.042, 0.138]], x, y, z, 32)],
    coffee: [lathe([[0, 0.006], [0.051, 0.008], [0.055, 0.03], [0.05, 0.052], [0, 0.053]], x, y, z, 24)],
  }
}

function kettle(x, z) {
  const y = TOP
  return [
    lathe([[0, 0], [0.078, 0.002], [0.08, 0.012], [0.056, 0.125], [0.05, 0.13], [0, 0.135]], x, y, z, 32),
    sphere(0.012, x, y + 0.146, z, 10),
    tube([[x + 0.066, y + 0.035, z], [x + 0.115, y + 0.045, z], [x + 0.118, y + 0.11, z], [x + 0.16, y + 0.152, z]], 0.0065, 22, 7),
    tube([[x - 0.052, y + 0.12, z], [x - 0.12, y + 0.13, z], [x - 0.125, y + 0.05, z]], 0.0085, 18, 7),
  ]
}

function shelves() {
  const rnd = seeded(77)
  const oak = []
  const ink = []
  const ceramic = []
  const clay = []
  const green = []
  const glass = []
  const beans = []
  const zc = -5.86
  ;[1.52, 1.98, 2.44].forEach((y, row) => {
    oak.push(box(2.9, 0.035, 0.26, 1.75, y, zc))
    for (let x = 0.42; x < 3.1; ) {
      const kind = (Math.floor(rnd() * 5) + row) % 5
      const base = y + 0.018
      if (kind === 0) {
        ;[0, 0.1, 0.2].forEach((dx) => { ceramic.push(cyl(0.042, 0.03, 0.065, x + dx, base + 0.033, zc, 16)); ceramic.push(cyl(0.042, 0.03, 0.065, x + dx, base + 0.095, zc, 16)) })
        x += 0.36
      } else if (kind === 1) {
        glass.push(cyl(0.056, 0.056, 0.19, x, base + 0.095, zc, 20))
        beans.push(cyl(0.05, 0.05, 0.13, x, base + 0.068, zc, 18))
        oak.push(cyl(0.058, 0.058, 0.02, x, base + 0.2, zc, 20))
        x += 0.17
      } else if (kind === 2) {
        ink.push(rbox(0.12, 0.2, 0.075, 0.012, x, base + 0.1, zc))
        x += 0.15
      } else if (kind === 3) {
        clay.push(cyl(0.062, 0.046, 0.1, x + 0.03, base + 0.05, zc, 18))
        for (let i = 0; i < 16; i++) {
          const a = rnd() * 6.28
          const l = 0.09 + rnd() * 0.13
          const px = x + 0.03
          green.push(tube([[px, base + 0.09, zc], [px + Math.cos(a) * l * 0.5, base + 0.13 + rnd() * 0.1, zc + Math.sin(a) * 0.06], [px + Math.cos(a) * l, base + 0.06 + rnd() * 0.12, zc + 0.03 + Math.sin(a) * 0.08]], 0.007, 5, 4))
        }
        x += 0.27
      } else {
        clay.push(rbox(0.1, 0.17, 0.07, 0.01, x, base + 0.085, zc), rbox(0.1, 0.17, 0.07, 0.01, x + 0.12, base + 0.085, zc))
        x += 0.27
      }
    }
  })
  ;[0.4, 1.75, 3.1].forEach((x) => ink.push(box(0.022, 1.3, 0.022, x, 2.02, zc + 0.1)))
  return { oak, ink, ceramic, clay, green, glass, beans }
}

const stool = (x, z) => ({
  ink: [
    ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => tube([[x + a * 0.19, 0, z + b * 0.19], [x + a * 0.12, 0.72, z + b * 0.12]], 0.011, 3, 7)),
    tube([[x - 0.17, 0.24, z - 0.17], [x + 0.17, 0.24, z - 0.17], [x + 0.17, 0.24, z + 0.17], [x - 0.17, 0.24, z + 0.17]], 0.008, 28, 6, true),
  ],
  oak: [cyl(0.175, 0.165, 0.04, x, 0.745, z, 30)],
})

export default function CoffeeBar({ m }) {
  const logo = useMemo(() => logoTexture(), [])
  const g = useMemo(() => {
    const w = BAR.x1 - BAR.x0
    const cx = (BAR.x0 + BAR.x1) / 2
    const front = BAR.z + BAR.depth / 2
    const slats = []
    const n = Math.round(w / 0.058)
    for (let i = 0; i < n; i++) slats.push(place(i))
    function place(i) {
      return new THREE.CylinderGeometry(0.026, 0.026, 0.92, 7, 1, true, -Math.PI / 2, Math.PI).translate(BAR.x0 + (i + 0.5) * (w / n), 0.56, front)
    }
    const slatGeo = merge(slats)
    const uv = slatGeo.attributes.uv
    const p = slatGeo.attributes.position
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getY(i), p.getX(i) * 1.9 + uv.getX(i) * 0.03)

    const machine = espressoMachine(0.05, -4.42)
    const grinders = [grinder(0.78, -4.42), grinder(1.04, -4.42)]
    const cx1 = chemex(1.62, -4.28)
    const v = v60(1.95, -4.26)
    const s = shelves()
    const stools = [-1.2, -0.35, 1.55, 2.4].map((x) => stool(x, -3.62))
    const all = (key, ...src) => src.flatMap((o) => o[key] ?? [])

    // Vitrina de barra
    const caseX = 2.75
    return {
      slats: slatGeo,
      oak: merge([box(w + 0.08, 0.05, BAR.depth + 0.1, cx, BAR.h, BAR.z), all('oak', cx1, s, ...stools), box(0.5, 0.02, 0.32, caseX, TOP + 0.035, -4.33)]),
      body: merge([box(w - 0.01, 1.04, BAR.depth - 0.02, cx, 0.53, BAR.z), box(3.6, 0.9, 0.5, 1.7, 0.45, -5.74)]),
      ink: merge([box(w, 0.1, 0.02, cx, 0.05, front + 0.01), machine.ink, all('ink', ...grinders, s, ...stools), kettle(2.24, -4.3), box(3.64, 0.04, 0.54, 1.7, 0.92, -5.74), box(0.56, 0.02, 0.38, caseX, TOP + 0.01, -4.33)]),
      steel: merge([machine.steel, all('steel', ...grinders)]),
      brass: merge(machine.brass),
      ceramic: merge([machine.cups, all('ceramic', v, s)]),
      clay: merge(s.clay),
      green: merge(s.green),
      glass: merge([all('glass', ...grinders, cx1, v, s), box(0.54, 0.3, 0.36, caseX, TOP + 0.17, -4.33)]),
      coffee: merge([all('beans', ...grinders, s), all('coffee', cx1, v)]),
      pastry: merge([-0.16, 0, 0.16].flatMap((dx) => [-0.07, 0.07].map((dz) => {
        const p2 = new THREE.SphereGeometry(0.052, 14, 9)
        return p2.scale(1.15, 0.62, 0.85).translate(caseX + dx, TOP + 0.075, -4.33 + dz)
      }))),
    }
  }, [])

  return (
    <group>
      <mesh geometry={g.body} material={m.oakDark} receiveShadow />
      <mesh geometry={g.slats} material={m.oak} castShadow receiveShadow />
      <mesh geometry={g.oak} material={m.oak} castShadow receiveShadow />
      <mesh geometry={g.ink} material={m.ink} castShadow />
      <mesh geometry={g.steel} material={m.steel} />
      <mesh geometry={g.brass} material={m.brass} />
      <mesh geometry={g.ceramic} material={m.ceramic} />
      <mesh geometry={g.clay} material={m.clay} />
      <mesh geometry={g.coffee} material={m.coffee} />
      <mesh geometry={g.green}>
        <meshStandardMaterial color="#4A7C44" roughness={0.7} />
      </mesh>
      <mesh geometry={g.pastry}>
        <meshStandardMaterial color="#c07d36" roughness={0.6} />
      </mesh>
      <mesh geometry={g.glass} material={m.glass} renderOrder={3} />
      <mesh position={[-1.35, 2.3, -5.985]}>
        <planeGeometry args={[1.5, 1.26]} />
        <meshBasicMaterial map={logo} transparent color="#ffdfa8" toneMapped={false} />
      </mesh>
    </group>
  )
}
