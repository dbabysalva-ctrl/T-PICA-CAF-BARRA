import { HAT_VIEWBOX, LOGO_PATHS, LOGO_VIEWBOX } from '../data/logo.js'

export function LogoFull({ className }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} fill="currentColor" fillRule="evenodd" role="img" aria-label="Típica Café Barra">
      {Object.values(LOGO_PATHS).map((d, i) => <path key={i} d={d} />)}
    </svg>
  )
}

export function LogoCompact() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox={HAT_VIEWBOX} className="h-8 w-auto" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={LOGO_PATHS.hat} /></svg>
      <span className="logo-type">TÍPICA <i>•</i> CAFÉ <i>•</i> BARRA <i>•</i></span>
    </span>
  )
}
