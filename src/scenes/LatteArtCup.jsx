import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { box, cyl, lathe, merge, rbox, seeded, tube } from './geometry.js'
import { latteTexture } from './textures.js'
import { sceneState } from './sceneState.js'

const TOP = 0.752
export const CUP = [-0.12, TOP, 2.42]
const FOOD = [0.34, TOP, 2.12]

const steamVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // Gira solo sobre el eje vertical para mirar siempre a la cámara
    vec4 origin = modelMatrix * vec4(0., 0., 0., 1.);
    vec3 look = normalize(vec3(cameraPosition.x - origin.x, 0., cameraPosition.z - origin.z));
    vec3 right = normalize(cross(vec3(0., 1., 0.), look));
    vec3 world = origin.xyz + right * position.x + vec3(0., position.y + .18, 0.);
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
  }`
const steamFragment = /* glsl */ `
  uniform float uTime; varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 uv = vUv;
    uv.x += (noise(vec2(uv.y * 2.2 - uTime * .32, 3.)) - .5) * .55 * uv.y;
    float n = noise(vec2(uv.x * 5., uv.y * 2.6 - uTime * .42)) * .65 + noise(vec2(uv.x * 11., uv.y * 5.5 - uTime * .7)) * .35;
    float column = smoothstep(.5, .06, abs(uv.x - .5) / (.42 + uv.y * .6));
    float fade = smoothstep(0., .14, uv.y) * smoothstep(1., .3, uv.y);
    gl_FragColor = vec4(1., .93, .82, smoothstep(.4, .95, n) * column * fade * .5);
  }`

function Steam() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  const ref = useRef()
  useFrame((_, dt) => (uniforms.uTime.value += Math.min(dt, 0.05)))
  return (
    <mesh ref={ref} position={[CUP[0], CUP[1] + 0.09, CUP[2]]} renderOrder={6}>
      <planeGeometry args={[0.17, 0.36, 1, 1]} />
      <shaderMaterial uniforms={uniforms} vertexShader={steamVertex} fragmentShader={steamFragment} transparent depthWrite={false} />
    </mesh>
  )
}

function Motes({ count }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const rnd = seeded(3)
    return new Float32Array(Array.from({ length: count }, () => [-2 + rnd() * 3.6, 0.9 + rnd() * 1.5, -0.6 + rnd() * 3.4]).flat())
  }, [count])
  const t = useRef(0)
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05)
    ref.current.position.set(Math.sin(t.current * 0.14) * 0.12, Math.sin(t.current * 0.2) * 0.08, Math.cos(t.current * 0.11) * 0.1)
  })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color="#FFD27D" size={0.006} transparent opacity={0.4} depthWrite={false} />
    </points>
  )
}

/** Hamburguesa con papas sobre tabla de madera. */
function useBurger() {
  return useMemo(() => {
    const rnd = seeded(14)
    const [x, y, z] = FOOD
    const by = y + 0.024
    const bx = x - 0.055
    const lettuce = new THREE.CylinderGeometry(0.082, 0.078, 0.014, 60, 1)
    const p = lettuce.attributes.position
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i))
      const edge = Math.hypot(p.getX(i), p.getZ(i)) > 0.05 ? 1 : 0
      p.setY(i, p.getY(i) + edge * Math.sin(a * 11) * 0.007)
      p.setX(i, p.getX(i) * (1 + edge * 0.05 * Math.sin(a * 7)))
    }
    lettuce.computeVertexNormals()
    const seeds = []
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4
      const r = Math.sqrt(i / 46) * 0.058
      const h = Math.sqrt(Math.max(0, 1 - (r / 0.076) ** 2)) * 0.05
      seeds.push(new THREE.SphereGeometry(0.0034, 6, 5).scale(1, 0.6, 0.65).rotateY(rnd() * 3).translate(bx + Math.cos(a) * r, by + 0.066 + h, z + Math.sin(a) * r))
    }
    const fries = []
    for (let i = 0; i < 26; i++) {
      const g = box(0.0095, 0.0095, 0.06 + rnd() * 0.03)
      g.rotateX((rnd() - 0.5) * 0.7).rotateY(rnd() * 3.1)
      fries.push(g.translate(x + 0.095 + (rnd() - 0.5) * 0.055, by + 0.008 + rnd() * 0.034, z + (rnd() - 0.5) * 0.1))
    }
    return {
      board: merge([rbox(0.34, 0.02, 0.23, 0.009, x, y + 0.011, z)]),
      bun: merge([
        lathe([[0, 0], [0.066, 0], [0.076, 0.009], [0.074, 0.02], [0, 0.021]], bx, by, z),
        lathe([[0, 0.0], [0.072, 0], [0.078, 0.008], [0.073, 0.026], [0.056, 0.044], [0.03, 0.054], [0, 0.057]], bx, by + 0.06, z),
      ]),
      patty: cyl(0.077, 0.079, 0.021, bx, by + 0.031, z, 36),
      cheese: box(0.128, 0.004, 0.128, bx, by + 0.044, z, [0, 0.5, 0]),
      lettuce: lettuce.translate(bx, by + 0.053, z),
      tomato: cyl(0.07, 0.07, 0.007, bx, by + 0.061, z, 30),
      seeds: merge(seeds),
      fries: merge(fries),
    }
  }, [])
}

export default function LatteArtCup({ m, tier, effects }) {
  const latte = useMemo(() => latteTexture(tier === 'low' ? 256 : 512), [tier])
  const burger = useBurger()
  const [x, y, z] = CUP
  const g = useMemo(() => ({
    ceramic: merge([
      // Plato
      lathe([[0, 0.004], [0.045, 0.004], [0.052, 0.002], [0.09, 0.014], [0.104, 0.021], [0.105, 0.024], [0.09, 0.019], [0.05, 0.009], [0, 0.009]], x, y, z, 56),
      // Taza: exterior, borde redondeado e interior
      lathe([[0, 0.012], [0.03, 0.012], [0.033, 0.018], [0.05, 0.034], [0.063, 0.058], [0.069, 0.086], [0.0695, 0.0885], [0.068, 0.09], [0.0662, 0.0885], [0.0645, 0.08], [0.056, 0.05], [0, 0.03]], x, y, z, 64),
      tube([[x + 0.062, y + 0.074, z], [x + 0.09, y + 0.079, z], [x + 0.101, y + 0.06, z], [x + 0.086, y + 0.04, z], [x + 0.054, y + 0.036, z]], 0.0062, 30, 10),
    ]),
    spoon: merge([
      tube([[x - 0.085, y + 0.026, z + 0.055], [x - 0.02, y + 0.024, z + 0.088], [x + 0.05, y + 0.03, z + 0.094]], 0.0028, 16, 7),
      new THREE.SphereGeometry(0.014, 16, 10).scale(1.45, 0.3, 1).rotateY(0.1).translate(x + 0.062, y + 0.029, z + 0.094),
    ]),
  }), [x, y, z])

  return (
    <group>
      <mesh geometry={g.ceramic} material={m.ceramic} castShadow receiveShadow />
      <mesh geometry={g.spoon} material={m.steel} castShadow />
      <mesh position={[x, y + 0.081, z]} rotation={[-Math.PI / 2, 0, 0.35]} receiveShadow>
        <circleGeometry args={[0.0655, 48]} />
        <meshStandardMaterial map={latte} roughness={0.75} />
      </mesh>
      <group>
        <mesh geometry={burger.board} material={m.oakDark} castShadow receiveShadow />
        <mesh geometry={burger.bun} castShadow receiveShadow><meshStandardMaterial color="#b8702d" roughness={0.48} /></mesh>
        <mesh geometry={burger.patty} castShadow><meshStandardMaterial color="#3d2013" roughness={0.85} /></mesh>
        <mesh geometry={burger.cheese}><meshStandardMaterial color="#F5B041" roughness={0.45} /></mesh>
        <mesh geometry={burger.lettuce} castShadow><meshStandardMaterial color="#6c9a45" roughness={0.6} side={THREE.DoubleSide} /></mesh>
        <mesh geometry={burger.tomato}><meshStandardMaterial color="#a8391f" roughness={0.4} /></mesh>
        <mesh geometry={burger.seeds}><meshStandardMaterial color="#f3dfb4" roughness={0.6} /></mesh>
        <mesh geometry={burger.fries} castShadow><meshStandardMaterial color="#dfa443" roughness={0.6} /></mesh>
      </group>
      {effects && !sceneState.reduced && <Steam />}
      {effects && tier !== 'low' && !sceneState.reduced && <Motes count={tier === 'high' ? 70 : 36} />}
    </group>
  )
}
