import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import CameraRig from '../scenes/CameraRig.jsx'
import CafeInterior from '../scenes/CafeInterior.jsx'
import BotanicalWall from '../scenes/BotanicalWall.jsx'
import CafeTables from '../scenes/CafeTables.jsx'
import CoffeeBar from '../scenes/CoffeeBar.jsx'
import HangingLights from '../scenes/HangingLights.jsx'
import LatteArtCup from '../scenes/LatteArtCup.jsx'
import { createMaterials } from '../scenes/materials.js'
import { sceneState } from '../scenes/sceneState.js'
import { MAX_DPR } from '../utils/performance.js'

/** Entorno cálido propio para los reflejos de metal, vidrio y cerámica. */
function WarmEnvironment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const env = new THREE.Scene()
    const panel = (color, power, w, h, x, y, z) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }))
      mesh.position.set(x, y, z)
      mesh.lookAt(0, 0, 0)
      env.add(mesh)
    }
    env.add(new THREE.Mesh(new THREE.SphereGeometry(12, 24, 16), new THREE.MeshBasicMaterial({ color: '#4a3325', side: THREE.BackSide })))
    panel('#fff0d6', 5, 5, 3, 0, 4, 7)
    panel('#ffc676', 7, 1.4, 1.4, -4, 4, -3)
    panel('#ffc676', 7, 1.4, 1.4, 4, 4, -3)
    panel('#ffb65c', 5, 6, 0.4, 0, 6, 0)
    panel('#4A7C44', 0.8, 7, 4, -8, 1, 0)
    const pmrem = new THREE.PMREMGenerator(gl)
    const rt = pmrem.fromScene(env, 0.03)
    scene.environment = rt.texture
    return () => {
      scene.environment = null
      rt.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

/** La escena no se mueve: las sombras se calculan una vez. Baja la resolución si el equipo no llega. */
function Governor({ tier, onReady, onTooSlow }) {
  const { gl, setDpr } = useThree()
  const s = useRef({ frames: 0, time: 0, dpr: Math.min(devicePixelRatio, MAX_DPR[tier]), ready: false })
  useEffect(() => {
    gl.shadowMap.autoUpdate = false
    gl.shadowMap.needsUpdate = true
  }, [gl])
  useFrame((_, dt) => {
    const c = s.current
    c.frames++
    if (!c.ready && c.frames > 2) {
      c.ready = true
      gl.shadowMap.needsUpdate = true
      onReady()
      c.frames = -40
      c.time = 0
    }
    if (c.frames <= 0 || sceneState.reduced) return
    c.time += Math.min(dt, 1)
    if (c.frames < 70 && c.time < 4) return
    const average = c.time / c.frames
    if (average > 1 / 42) {
      if (c.dpr > 0.7) {
        c.dpr = Math.max(0.7, c.dpr * (average > 1 / 20 ? 0.6 : 0.82))
        setDpr(c.dpr)
      } else if (average > 1 / 10) onTooSlow()
    }
    c.frames = 0
    c.time = 0
  })
  return null
}

export default function CafeScene({ tier, view, layout, active, hotspotEls, onReady, onLost, onTooSlow }) {
  const materials = useMemo(() => createMaterials(tier), [tier])
  const [ready, setReady] = useState(false)
  // La primera imagen se dibuja siempre; después el bucle se detiene fuera de pantalla.
  const frameloop = !ready ? 'always' : !active ? 'never' : sceneState.reduced ? 'demand' : 'always'
  return (
    <Canvas
      className="scene-canvas"
      aria-hidden="true"
      frameloop={frameloop}
      dpr={Math.min(devicePixelRatio, MAX_DPR[tier])}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{ antialias: tier !== 'low', powerPreference: 'high-performance' }}
      camera={{ fov: 47, near: 0.05, far: 30, position: [0.52, 1.36, 3.92] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.domElement.addEventListener('webglcontextlost', onLost)
      }}
    >
      <color attach="background" args={['#241711']} />
      <WarmEnvironment />
      <HangingLights m={materials} tier={tier} />
      <CafeInterior m={materials} tier={tier} />
      <BotanicalWall m={materials} tier={tier} />
      <CafeTables m={materials} />
      <CoffeeBar m={materials} />
      <LatteArtCup m={materials} tier={tier} effects />
      <CameraRig view={view} layout={layout} hotspotEls={hotspotEls} />
      <Governor tier={tier} onTooSlow={onTooSlow} onReady={() => { setReady(true); onReady() }} />
    </Canvas>
  )
}
