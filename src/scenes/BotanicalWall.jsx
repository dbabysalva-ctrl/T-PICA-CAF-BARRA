import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { box, merge, seeded } from './geometry.js'
import { sceneState } from './sceneState.js'

const AREA = { x: -3.56, y0: 1.02, y1: 3.12, z0: -5.2, z1: 3.1 }
const COUNT = { high: 6400, medium: 4000, low: 1900 }

/** Hoja plegada por el nervio y arqueada. Nace en el origen y crece hacia +Y. */
function leafGeometry(width, rows, shape, bend, fold) {
  const pos = []
  const idx = []
  for (let i = 0; i <= rows; i++) {
    const t = i / rows
    const w = width * shape(t)
    const z = -bend * t * t
    pos.push(-w, t, z + fold * w, 0, t, z, w, t, z + fold * w)
    if (i < rows) {
      const a = i * 3
      idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a + 1, a + 2, a + 4, a + 2, a + 5, a + 4)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

const KINDS = [
  // Corazón ancho, tipo poto
  { share: 0.46, size: [0.1, 0.19], make: (r) => leafGeometry(0.4, r, (t) => Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.8), 0.32, 0.35) },
  // Lanza larga, tipo helecho
  { share: 0.34, size: [0.18, 0.36], make: (r) => leafGeometry(0.13, r + 1, (t) => Math.sin(Math.PI * Math.pow(t, 0.7)), 0.55, 0.5) },
  // Hoja oval grande
  { share: 0.2, size: [0.15, 0.27], make: (r) => leafGeometry(0.27, r, (t) => Math.sin(Math.PI * Math.pow(t, 0.8)), 0.42, 0.42) },
]

const noise = (a, b) => Math.sin(a * 1.7 + b * 2.3) * 0.5 + Math.sin(a * 3.9 - b * 1.3 + 2) * 0.3 + Math.sin(a * 0.8 + b * 5.1) * 0.2

function Foliage({ kind, count, seed, tier, material }) {
  const ref = useRef()
  const geometry = useMemo(() => kind.make(tier === 'low' ? 2 : 4), [kind, tier])

  useLayoutEffect(() => {
    const rnd = seeded(seed)
    const mat = new THREE.Matrix4()
    const X = new THREE.Vector3()
    const Y = new THREE.Vector3()
    const Z = new THREE.Vector3()
    const out = new THREE.Vector3()
    const color = new THREE.Color()
    const tones = ['#2E5A36', '#4A7C44', '#234a2c', '#3a6a3c', '#5f9150'].map((c) => new THREE.Color(c))
    const grow = tier === 'low' ? 1.5 : tier === 'medium' ? 1.18 : 1
    for (let i = 0; i < count; i++) {
      const z = AREA.z0 + rnd() * (AREA.z1 - AREA.z0)
      const y = AREA.y0 + rnd() * (AREA.y1 - AREA.y0)
      const lump = noise(z * 1.6, y * 1.9)
      const depth = rnd()
      const x = AREA.x + 0.02 + (0.1 + 0.1 * lump) * depth + Math.max(0, lump) * 0.08
      out.set(1, 0.28 + rnd() * 0.25, (rnd() - 0.5) * 0.5).normalize()
      Y.set(0.35 + rnd() * 0.75, -0.75 + rnd() * 1.15, (rnd() - 0.5) * 1.7).normalize()
      Z.copy(out).addScaledVector(Y, -out.dot(Y)).normalize()
      X.crossVectors(Y, Z)
      const s = (kind.size[0] + rnd() * (kind.size[1] - kind.size[0])) * grow * (0.85 + 0.3 * lump)
      mat.makeBasis(X, Y, Z).scale(new THREE.Vector3(s, s, s)).setPosition(x, y, z)
      ref.current.setMatrixAt(i, mat)
      // Manchas de especie por zona, más oscuras al fondo del follaje
      const zone = noise(z * 2.6 + seed, y * 2.2)
      color.copy(tones[Math.floor(rnd() * 4)]).lerp(tones[zone > 0.25 ? 4 : 2], Math.min(0.6, Math.abs(zone)))
      color.multiplyScalar(0.4 + depth * 0.62)
      ref.current.setColorAt(i, color)
    }
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
    ref.current.computeBoundingSphere()
  }, [count, kind, seed, tier])

  return <instancedMesh ref={ref} args={[geometry, material, count]} receiveShadow={tier === 'high'} />
}

export default function BotanicalWall({ m, tier }) {
  const uniforms = useRef({ uTime: { value: 0 } })
  const material = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, side: THREE.DoubleSide, envMapIntensity: 0.7 })
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.current.uTime
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float sway = sin(uTime * 0.9 + instanceMatrix[3].z * 2.1 + instanceMatrix[3].y * 3.3);
         transformed.x += sway * 0.05 * position.y * position.y;
         transformed.z += sway * 0.035 * position.y;`,
      )
    }
    return mat
  }, [])

  const frame = useMemo(() => {
    const len = AREA.z1 - AREA.z0 + 0.1
    const mid = (AREA.z1 + AREA.z0) / 2
    return {
      back: box(0.03, AREA.y1 - AREA.y0 + 0.1, len, AREA.x - 0.01, (AREA.y0 + AREA.y1) / 2, mid),
      rail: merge([box(0.12, 0.05, len + 0.06, AREA.x + 0.03, AREA.y1 + 0.05, mid), box(0.12, 0.05, len + 0.06, AREA.x + 0.03, AREA.y0 - 0.06, mid)]),
    }
  }, [])

  useFrame((_, dt) => {
    if (!sceneState.reduced) uniforms.current.uTime.value += Math.min(dt, 0.05)
  })

  return (
    <group>
      <mesh geometry={frame.back}>
        <meshStandardMaterial color="#13251a" roughness={1} />
      </mesh>
      <mesh geometry={frame.rail} material={m.ink} />
      {KINDS.map((kind, i) => (
        <Foliage key={i} kind={kind} seed={31 + i * 17} tier={tier} material={material} count={Math.round(COUNT[tier] * kind.share)} />
      ))}
    </group>
  )
}
