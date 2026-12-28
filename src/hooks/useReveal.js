import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Revelado al hacer scroll. Sin JS o con movimiento reducido, el contenido se ve igual. */
export function useReveal() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add({ ok: '(prefers-reduced-motion: no-preference)', small: '(max-width: 767px)' }, ({ conditions }) => {
      if (!conditions.ok) return
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, { y: conditions.small ? 18 : 34, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
      })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])
}
