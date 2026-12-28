import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import * as THREE from 'three'
import { HOTSPOTS, PORTRAIT, sceneState, VIEWS } from './sceneState.js'

const pos = new THREE.Vector3()
const target = new THREE.Vector3()
const arm = new THREE.Vector3()
const projected = new THREE.Vector3()
const clamp = THREE.MathUtils.clamp
const UP = new THREE.Vector3(0, 1, 0)

/** layout: 'text' (titular visible), 'panel' (tarjeta abierta) o 'free'. */
export default function CameraRig({ view, layout, hotspotEls }) {
  const { gl, camera, size, invalidate } = useThree()
  const rig = useRef(null)
  const look = useRef({ yaw: 0, pitch: 0, cy: 0, cp: 0, mx: 0, my: 0, drag: null })
  const portrait = size.width / size.height < 0.85
  const framing = (portrait && PORTRAIT[view]) || VIEWS[view]

  if (!rig.current) {
    const v = framing
    rig.current = { px: v.pos[0], py: v.pos[1], pz: v.pos[2], tx: v.target[0], ty: v.target[1], tz: v.target[2], sx: 0, sy: 0 }
  }

  useEffect(() => {
    sceneState.invalidate = invalidate
  }, [invalidate])

  useEffect(() => {
    const v = framing
    look.current.yaw = look.current.pitch = 0
    const tween = gsap.to(rig.current, {
      px: v.pos[0], py: v.pos[1], pz: v.pos[2], tx: v.target[0], ty: v.target[1], tz: v.target[2],
      duration: sceneState.reduced ? 0 : 2.1, ease: 'power3.inOut', onUpdate: invalidate,
    })
    invalidate()
    return () => tween.kill()
  }, [framing, invalidate])

  useEffect(() => {
    // Desplaza el encuadre para que la interfaz no tape la taza
    const [sx, sy] = layout === 'text' ? (portrait ? [0, 0.1] : [0.15, 0]) : layout === 'panel' ? (portrait ? [0, -0.2] : [-0.15, 0]) : [0, 0]
    const tween = gsap.to(rig.current, { sx, sy, duration: sceneState.reduced ? 0 : 1.2, ease: 'power2.inOut', onUpdate: invalidate })
    invalidate()
    return () => tween.kill()
  }, [layout, portrait, invalidate])

  useEffect(() => {
    const el = gl.domElement
    const l = look.current
    const down = (e) => { l.drag = { x: e.clientX, y: e.clientY, yaw: l.yaw, pitch: l.pitch } }
    const up = () => { l.drag = null }
    const move = (e) => {
      if (e.pointerType === 'mouse') {
        l.mx = (e.clientX / innerWidth) * 2 - 1
        l.my = (e.clientY / innerHeight) * 2 - 1
      }
      if (!l.drag) return
      const v = VIEWS[sceneState.view]
      l.yaw = clamp(l.drag.yaw + ((e.clientX - l.drag.x) / size.width) * 1.5, -v.yaw, v.yaw)
      l.pitch = clamp(l.drag.pitch + ((e.clientY - l.drag.y) / size.height) * 0.7, -v.pitch, v.pitch)
      invalidate()
    }
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
    }
  }, [gl, size, invalidate])

  useFrame((_, dt) => {
    const r = rig.current
    const l = look.current
    const v = VIEWS[view]
    sceneState.view = view
    const still = sceneState.reduced
    const k = still ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 5)
    l.cy += (l.yaw + (still ? 0 : -l.mx * 0.045) - l.cy) * k
    l.cp += (l.pitch + (still ? 0 : -l.my * 0.02) - l.cp) * k

    pos.set(r.px, r.py + sceneState.scroll * 0.22, r.pz)
    target.set(r.tx, r.ty, r.tz)
    if (v.orbit) {
      arm.subVectors(pos, target).applyAxisAngle(UP, -l.cy)
      arm.y = Math.max(0.14, arm.y + l.cp * 1.2)
      pos.copy(target).add(arm)
    } else {
      arm.subVectors(target, pos)
      const len = arm.length()
      arm.applyAxisAngle(UP, l.cy)
      arm.y += Math.tan(l.cp) * len
      target.copy(pos).add(arm)
    }
    camera.position.copy(pos)
    camera.lookAt(target)
    camera.fov = portrait ? 62 : 47
    camera.setViewOffset(size.width, size.height, -r.sx * size.width, -r.sy * size.height, size.width, size.height)
    camera.updateMatrixWorld()

    HOTSPOTS.forEach((h) => {
      const el = hotspotEls.current[h.id]
      if (!el) return
      projected.set(...h.position).project(camera)
      const x = (projected.x * 0.5 + 0.5) * size.width
      const y = (-projected.y * 0.5 + 0.5) * size.height
      const visible = projected.z < 1 && x > 24 && x < size.width - 24 && y > 80 && y < size.height - 70
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      el.style.visibility = visible ? 'visible' : 'hidden'
    })
  })
  return null
}
