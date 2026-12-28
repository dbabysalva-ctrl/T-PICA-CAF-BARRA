import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Todas las piezas estáticas se acumulan por material y se fusionan: un draw call por material.

const FACE_DIMS = (w, h, d) => [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]

/** Caja con UV en metros y la veta orientada al lado más largo de cada cara. */
export function box(w, h, d, x = 0, y = 0, z = 0, rot) {
  const g = new THREE.BoxGeometry(w, h, d)
  const uv = g.attributes.uv
  FACE_DIMS(w, h, d).forEach(([u, v], face) => {
    const shift = (x * 1.7 + z * 2.3 + face * 0.31) % 1
    for (let i = face * 4; i < face * 4 + 4; i++) {
      const a = uv.getX(i) * u
      const b = uv.getY(i) * v
      if (v > u) uv.setXY(i, b + shift, a + shift)
      else uv.setXY(i, a + shift, b + shift)
    }
  })
  return place(g, x, y, z, rot)
}

export function rbox(w, h, d, r, x = 0, y = 0, z = 0, rot) {
  return place(new RoundedBoxGeometry(w, h, d, 3, r), x, y, z, rot)
}

export function cyl(rt, rb, h, x = 0, y = 0, z = 0, seg = 16, rot) {
  return place(new THREE.CylinderGeometry(rt, rb, h, seg), x, y, z, rot)
}

export function sphere(r, x = 0, y = 0, z = 0, seg = 16) {
  return place(new THREE.SphereGeometry(r, seg, Math.ceil(seg * 0.7)), x, y, z)
}

export function lathe(points, x = 0, y = 0, z = 0, seg = 40) {
  return place(new THREE.LatheGeometry(points.map(([a, b]) => new THREE.Vector2(a, b)), seg), x, y, z)
}

/** Tubo suave a partir de puntos [x, y, z]. */
export function tube(points, r, seg = 20, radial = 8, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed, 'catmullrom', 0.35)
  return new THREE.TubeGeometry(curve, seg, r, radial, closed)
}

export function place(g, x, y, z, rot) {
  if (rot) g.rotateX(rot[0]).rotateY(rot[1]).rotateZ(rot[2])
  return g.translate(x, y, z)
}

export function merge(list) {
  const flat = list.flat(Infinity).map((g) => (g.index ? g.toNonIndexed() : g))
  const merged = mergeGeometries(flat)
  list.flat(Infinity).forEach((g) => g.dispose())
  return merged
}

/** Copia una pieza en varias posiciones [x, y, z, giroY]. */
export function repeat(make, spots) {
  return spots.map(([x, y, z, ry = 0]) => {
    const list = [make()].flat(Infinity)
    list.forEach((g) => g.rotateY(ry).translate(x, y, z))
    return list
  })
}

/** Generador pseudoaleatorio con semilla: la escena es idéntica en cada visita. */
export function seeded(seed) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
