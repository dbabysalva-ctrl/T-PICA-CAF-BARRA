import { useMemo } from 'react'
import * as THREE from 'three'
import { box, merge } from './geometry.js'
import { muralTexture, shadowTexture } from './textures.js'
import { TABLE_SPOTS } from './layout.js'

export const ROOM = { left: -3.6, right: 3.6, back: -6, front: 5.4, height: 3.25 }

function ContactShadows() {
  const { geometry, map } = useMemo(() => {
    const quad = (x, z, w, d) => new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, 0.006, z)
    return {
      map: shadowTexture(),
      geometry: merge([
        ...TABLE_SPOTS.map(([x, , z]) => quad(x, z, 1.5, 1.5)),
        quad(0.75, -4.0, 6.6, 1.5),
        quad(-3.1, -0.9, 1.6, 8.6),
      ]),
    }
  }, [])
  return (
    <mesh geometry={geometry} renderOrder={1}>
      <meshBasicMaterial map={map} transparent opacity={0.62} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export default function CafeInterior({ m, tier }) {
  const { left, right, back, front, height } = ROOM
  const depth = front - back
  const cz = (front + back) / 2
  const mural = useMemo(() => muralTexture(tier === 'low' ? 1024 : 2048), [tier])

  const g = useMemo(() => {
    const floor = new THREE.PlaneGeometry(right - left, depth).rotateX(-Math.PI / 2).translate(0, 0, cz)
    const uv = floor.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * depth * 0.5, uv.getX(i) * (right - left) * 0.62)
    const beams = [-4.6, -2.8, -1, 0.8, 2.6].map((z) => box(right - left, 0.16, 0.14, 0, height - 0.08, z))
    // Zócalo de listones bajo el mural
    const slats = []
    for (let z = -3.45; z < 3.6; z += 0.11) slats.push(box(0.03, 0.92, 0.085, right - 0.02, 0.5, z))
    return {
      floor,
      walls: merge([
        box(right - left, height, 0.1, 0, height / 2, back - 0.05),
        box(0.1, height, depth, left - 0.05, height / 2, cz),
        box(0.1, height, depth, right + 0.05, height / 2, cz),
      ]),
      ceiling: box(right - left, 0.1, depth, 0, height + 0.05, cz),
      beams: merge(beams),
      trim: merge([...slats, box(0.07, 0.05, 7.1, right - 0.035, 0.98, 0)]),
      frame: merge([
        box(0.05, 0.04, 5.3, right - 0.025, 1.08, -0.75),
        box(0.05, 0.04, 5.3, right - 0.025, 2.98, -0.75),
        box(0.05, 1.94, 0.04, right - 0.025, 2.03, -3.4),
        box(0.05, 1.94, 0.04, right - 0.025, 2.03, 1.9),
      ]),
    }
  }, [left, right, back, front, height, depth, cz])

  return (
    <group>
      <mesh geometry={g.floor} material={m.floor} receiveShadow />
      <mesh geometry={g.walls} material={m.wall} receiveShadow />
      <mesh geometry={g.ceiling} material={m.ceiling} castShadow />
      <mesh geometry={g.beams} material={m.oakDark} />
      <mesh geometry={g.trim} material={m.oakDark} receiveShadow />
      <mesh geometry={g.frame} material={m.ink} />
      <mesh position={[right - 0.012, 2.03, -0.75]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[5.28, 1.9]} />
        <meshStandardMaterial map={mural} roughness={0.88} />
      </mesh>
      <ContactShadows />
    </group>
  )
}
