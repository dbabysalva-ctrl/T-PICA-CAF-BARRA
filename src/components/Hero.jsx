import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { BRAND } from '../data/brand.js'
import { sceneState, VIEWS } from '../scenes/sceneState.js'
import { detectTier, hasWebGL, prefersReducedMotion } from '../utils/performance.js'
import { HotspotButtons, HotspotPanel } from './Hotspots.jsx'
import SceneControls from './SceneControls.jsx'

// ?vista=barra abre la web directamente en esa cámara.
const requested = new URLSearchParams(location.search).get('vista')
const startView = Object.hasOwn(VIEWS, requested ?? '') ? requested : null

const CafeScene = lazy(() => import('./CafeScene.jsx'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) {
    console.warn('Escena 3D no disponible, se muestra la imagen fija.', error)
    this.props.onFail()
  }
  render() { return this.state.failed ? null : this.props.children }
}

export default function Hero({ onOpenMenu, onOpenProduct, paused }) {
  const [webgl, setWebgl] = useState(() => !new URLSearchParams(location.search).has('sin3d') && hasWebGL())
  const tier = useMemo(detectTier, [])
  const [ready, setReady] = useState(false)
  const [view, setView] = useState(startView ?? 'salon')
  const [exploring, setExploring] = useState(Boolean(startView))
  const [spot, setSpot] = useState(null)
  const [night, setNight] = useState(true)
  const [visible, setVisible] = useState(true)
  const hotspotEls = useRef({})
  const root = useRef(null)
  const fail = useCallback(() => setWebgl(false), [])
  // Con ?calidad=… no se abandona el 3D: sirve para revisar la escena en equipos sin GPU.
  const tooSlow = useCallback(() => { if (!new URLSearchParams(location.search).has('calidad')) setWebgl(false) }, [])
  const onReady = useCallback(() => setReady(true), [])

  sceneState.reduced = prefersReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.02 })
    io.observe(root.current)
    const onScroll = () => { sceneState.scroll = Math.min(1, scrollY / innerHeight) }
    const onHide = () => setVisible(!document.hidden && scrollY < innerHeight)
    addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onHide)
    return () => {
      io.disconnect()
      removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [])

  useEffect(() => {
    if (sceneState.reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', { y: 26, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.15 })
    }, root)
    return () => ctx.revert()
  }, [])

  const showText = !exploring && !spot && view === 'salon'
  const layout = spot ? 'panel' : showText ? 'text' : 'free'

  const toggleNight = () => {
    const next = !night
    setNight(next)
    gsap.to(sceneState, { night: next ? 1 : 0, duration: sceneState.reduced ? 0 : 1.8, ease: 'power2.inOut', onUpdate: () => sceneState.invalidate(), onComplete: () => sceneState.invalidate() })
  }
  const selectView = (id) => { setSpot(null); setView(id); setExploring(true) }
  const selectSpot = (h) => { setSpot(h.id); setView(h.view); setExploring(true) }
  const closeSpot = () => { setSpot(null); setView('salon') }
  const back = () => { setSpot(null); setView('salon'); setExploring(false) }

  return (
    <section id="inicio" ref={root} className={`hero ${night ? 'is-night' : 'is-day'}`} data-ready={ready} data-tier={tier} aria-label="Experiencia 3D del salón">
      <img src="/images/salon-3d.webp" alt="Visualización 3D del salón de Típica: muro verde, mesas de madera y barra de café al fondo" className="hero-poster" fetchPriority="high" width="1600" height="900" />
      {webgl && (
        <SceneBoundary onFail={fail}>
          <Suspense fallback={null}>
            <div className={`scene-layer ${ready ? 'is-ready' : ''}`}>
              <CafeScene tier={tier} view={view} layout={layout} active={visible && !paused} hotspotEls={hotspotEls} onReady={onReady} onLost={fail} onTooSlow={tooSlow} />
            </div>
          </Suspense>
        </SceneBoundary>
      )}
      <div className={`hero-shade ${showText ? '' : 'is-off'}`} aria-hidden="true" />

      <div className={`hero-copy ${showText ? '' : 'is-off'}`} inert={!showText}>
        <h1>{BRAND.heroTitle}</h1>
        <p>{BRAND.heroText}</p>
        <div className="flex flex-wrap gap-3">
          {webgl
            ? <button type="button" className="btn btn-green" onClick={() => setExploring(true)}>Explorar el local</button>
            : <a className="btn btn-green" href="#espacio">Explorar el local</a>}
          <button type="button" className="btn btn-amber" onClick={() => onOpenMenu({})}>Ver carta</button>
        </div>
      </div>

      {webgl && ready && <HotspotButtons els={hotspotEls} active={spot} onSelect={selectSpot} />}
      {webgl && exploring && !spot && (
        <div className="explore-hint">
          <p>Arrastra para mirar. Toca un punto ámbar para conocer más.</p>
          <button type="button" className="btn-text" onClick={back}>Volver al inicio</button>
        </div>
      )}
      {!webgl && !spot && <HotspotButtons inline active={spot} onSelect={(h) => setSpot(h.id)} />}
      {spot && <HotspotPanel id={spot} onClose={closeSpot} onOpenMenu={onOpenMenu} onOpenProduct={onOpenProduct} />}

      <SceneControls view={view} onView={selectView} night={night} onNight={toggleNight} onMenu={() => onOpenMenu({})} interactive={webgl} />
    </section>
  )
}
