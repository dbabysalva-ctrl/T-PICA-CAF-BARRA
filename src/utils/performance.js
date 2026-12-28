export function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

/** Calidad inicial según el dispositivo. ?calidad=low|medium|high la fuerza para pruebas. */
export function detectTier() {
  const forced = new URLSearchParams(location.search).get('calidad')
  if (['low', 'medium', 'high'].includes(forced)) return forced
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = navigator.deviceMemory ?? 4
  const touch = matchMedia('(pointer: coarse)').matches
  if (navigator.connection?.saveData || cores <= 3 || memory <= 2) return 'low'
  if (touch) return cores >= 8 && memory >= 4 ? 'medium' : 'low'
  return cores >= 8 && memory >= 8 ? 'high' : 'medium'
}

export const MAX_DPR = { low: 1.1, medium: 1.5, high: 1.8 }

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
