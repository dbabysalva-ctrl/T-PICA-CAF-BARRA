import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { cyl, merge, seeded, tube } from './geometry.js'
import { glowTexture } from './textures.js'
import { sceneState } from './sceneState.js'
import { ROOM } from './CafeInterior.jsx'

// Lámparas esféricas: [x, y, z, radio]
const PENDANTS = [
  [-2.35, 2.2, 0.8, 0.14], [-2.35, 2.36, -0.7, 0.11], [-2.35, 2.2, -2.2, 0.14], [-2.35, 2.36, -3.7, 0.11],
  [0.1, 2.12, -4.2, 0.13], [1.4, 2.12, -4.2, 0.13], [2.7, 2.12, -4.2, 0.13],
  [2.3, 2.3, 0.75, 0.13], [2.3, 2.3, -1.35, 0.13],
]
const STRANDS = [-3.3, -1.5, 0.3]

function strandPoints(z, i) {
  const pts = []
  for (let k = 0; k <= 24; k++) {
    const t = k / 24
    const swag = Math.abs(Math.sin(t * Math.PI * 3)) * 0.24
    pts.push([ROOM.left + 0.3 + t * (ROOM.right - ROOM.left - 0.4), 3.05 - swag, z + Math.sin(t * 3 + i) * 0.35])
  }
  return pts
}

export default function HangingLights({ m, tier }) {
  const bulbs = useRef()
  const lights = useRef([])
  const glowMat = useRef()
  const tinyGlow = useRef()
  const key = useRef()
  const sun = useRef()
  const hemi = useRef()
  const glow = useMemo(() => glowTexture(), [])

  const { cables, globes, bulbSpots, glowGeo, dots } = useMemo(() => {
    const rnd = seeded(5)
    const cableParts = PENDANTS.flatMap(([x, y, z, r]) => [
      cyl(0.005, 0.005, ROOM.height - y - r, x, (ROOM.height + y + r) / 2, z, 6),
      cyl(0.03, 0.038, 0.06, x, y + r + 0.015, z, 14),
      cyl(0.05, 0.05, 0.025, x, ROOM.height - 0.012, z, 18),
    ])
    const spots = []
    STRANDS.forEach((z, i) => {
      const pts = strandPoints(z, i)
      cableParts.push(tube(pts, 0.005, 70, 5))
      pts.forEach(([x, y, zz], k) => k && spots.push([x, y - 0.045 - rnd() * 0.01, zz]))
    })
    const quad = new Float32Array(PENDANTS.flatMap(([x, y, z]) => [x, y, z]))
    const g1 = new THREE.BufferGeometry()
    g1.setAttribute('position', new THREE.BufferAttribute(quad, 3))
    const g2 = new THREE.BufferGeometry()
    g2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(spots.flat()), 3))
    return {
      cables: merge(cableParts),
      globes: merge(PENDANTS.map(([x, y, z, r]) => new THREE.SphereGeometry(r, 28, 20).translate(x, y, z))),
      bulbSpots: spots,
      glowGeo: g1,
      dots: g2,
    }
  }, [])

  useLayoutEffect(() => {
    const mat = new THREE.Matrix4()
    bulbSpots.forEach((p, i) => bulbs.current.setMatrixAt(i, mat.makeTranslation(...p)))
    bulbs.current.instanceMatrix.needsUpdate = true
    key.current.target.updateMatrixWorld()
    sun.current.target.updateMatrixWorld()
  }, [bulbSpots])

  // Vidrio opalino: centro claro y borde ámbar. Va después del halo para no mezclarse con él.
  const globeMat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uCore: { value: new THREE.Color('#FFE6B0') }, uEdge: { value: new THREE.Color('#F5B041') }, uPower: { value: 1 } },
    vertexShader: 'varying float vF; void main() { vec4 p = modelViewMatrix * vec4(position, 1.); vF = max(0., dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }',
    fragmentShader: `uniform vec3 uCore; uniform vec3 uEdge; uniform float uPower; varying float vF;
      void main() { gl_FragColor = vec4(mix(uEdge * .82, uCore, smoothstep(.1, .95, vF)) * uPower, 1.);
      #include <colorspace_fragment>
      }`,
  }), [])
  const bulbMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#FFD27D', toneMapped: false }), [])

  useFrame(({ gl, scene }) => {
    const n = sceneState.night
    const mix = THREE.MathUtils.lerp
    lights.current.forEach((l) => l && (l.intensity = l.userData.base * mix(0.32, 1, n)))
    key.current.intensity = mix(7, 24, n)
    sun.current.intensity = mix(3.1, 0.12, n)
    hemi.current.intensity = mix(1.55, 0.42, n)
    scene.environmentIntensity = mix(0.85, 0.4, n)
    gl.toneMappingExposure = mix(1.12, 1.06, n)
    globeMat.uniforms.uPower.value = mix(0.86, 1, n)
    bulbMat.color.setRGB(1, 0.68, 0.3).multiplyScalar(mix(0.9, 1.15, n))
    glowMat.current.opacity = mix(0.12, 0.8, n)
    tinyGlow.current.opacity = mix(0.12, 0.85, n)
  })

  const point = (i, position, base, distance) => (
    <pointLight key={i} ref={(l) => (lights.current[i] = l)} userData={{ base }} position={position} color="#FFC98C" distance={distance} decay={1.7} />
  )

  return (
    <group>
      <hemisphereLight ref={hemi} color="#ffe9c9" groundColor="#5b3a22" />
      <directionalLight
        ref={sun} color="#fff0d8" position={[2.6, 3.6, 9]} target-position={[-0.8, 0.4, -1.5]}
        castShadow={tier !== 'low'} shadow-mapSize={tier === 'high' ? [2048, 2048] : [1024, 1024]} shadow-bias={-0.0006} shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-5, 5, 5, -5, 1, 18]} />
      </directionalLight>
      <spotLight
        ref={key} color="#FFD6A0" position={[-0.75, 2.75, 3.15]} target-position={[0.1, 0.7, 2.2]} angle={0.62} penumbra={0.9} decay={1.6} distance={7}
        castShadow shadow-mapSize={tier === 'low' ? [512, 512] : [1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.01} shadow-radius={5}
      />
      {point(0, [-2.15, 2.0, 0.1], 7.5, 6)}
      {point(1, [-2.15, 2.0, -2.9], 7.5, 6)}
      {point(2, [0.75, 2.0, -3.85], 9, 6.5)}
      {point(3, [2.15, 2.05, -0.3], 7, 5.5)}
      {tier !== 'low' && point(4, [1.2, 2.3, -5.35], 3.4, 3.6)}

      <mesh geometry={cables} material={m.ink} />
      <mesh geometry={globes} material={globeMat} renderOrder={5} />
      <instancedMesh ref={bulbs} args={[undefined, bulbMat, bulbSpots.length]}>
        <sphereGeometry args={[0.021, 10, 8]} />
      </instancedMesh>
      <points geometry={glowGeo} renderOrder={4}>
        <pointsMaterial ref={glowMat} map={glow} color="#F5A53A" size={1.7} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </points>
      <points geometry={dots} renderOrder={4}>
        <pointsMaterial ref={tinyGlow} map={glow} color="#F5A53A" size={0.34} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </points>
    </group>
  )
}
