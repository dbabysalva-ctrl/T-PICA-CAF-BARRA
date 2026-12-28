import { HOTSPOTS } from '../scenes/sceneState.js'
import { getCategory, getProducts } from '../data/menuRepository.js'
import { formatPrice } from '../utils/whatsapp.js'

const byId = (id) => getProducts().find((p) => p.id === id)
const CONTENT = {
  muro: {
    title: 'El muro verde',
    text: 'Un ambiente acogedor para trabajar, conversar o pasar la tarde.',
  },
  taza: {
    title: 'Cafés de Especialidad & Métodos',
    text: 'Del espresso corto al cold brew servido con hielo.',
    rows: [
      { category: 'espresso-bar', label: 'Espresso Bar', picks: ['espresso-bar-capuccino', 'espresso-bar-flat-white'] },
      { category: 'iced-coffees', label: 'Bebidas frías', picks: ['iced-coffees-iced-latte', 'iced-coffees-orange-coffee'] },
      { category: 'iced-coffees', label: 'Cold Brew', picks: ['iced-coffees-coldbrew-on-the-rock', 'iced-coffees-coldbrew-tipica'] },
    ],
  },
  mesa: {
    title: 'Para poner en la mesa',
    text: 'Elige una sección y mira la carta con precios.',
    rows: [
      { category: 'hamburguesas', label: 'Burgers' },
      { category: 'pokebowls', label: 'Poke Bowls' },
      { category: 'saladitos', label: 'Saladitos' },
      { category: 'antojitos-para-compartir', label: 'Antojitos' },
      { category: 'waffles-creps', label: 'Postres' },
    ],
  },
}
const from = (category) => Math.min(...getProducts(category).map((p) => p.price))

export function HotspotButtons({ els, active, onSelect, inline }) {
  return (
    <div className={inline ? 'hotspots-inline' : 'hotspots'}>
      {HOTSPOTS.map((h) => (
        <button
          key={h.id} type="button" ref={(el) => { if (els) els.current[h.id] = el }}
          className={`hotspot ${active === h.id ? 'is-active' : ''}`} aria-expanded={active === h.id} onClick={() => onSelect(h)}
        >
          <span className="hotspot-dot" aria-hidden="true" />
          <span className="hotspot-label">{h.label}</span>
        </button>
      ))}
    </div>
  )
}

export function HotspotPanel({ id, onClose, onOpenMenu, onOpenProduct }) {
  const c = CONTENT[id]
  return (
    <section className="hotspot-panel" aria-label={c.title} aria-live="polite">
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-display text-2xl leading-tight">{c.title}</h2>
        <button type="button" className="btn-text -mt-2 shrink-0" onClick={onClose}>Cerrar</button>
      </div>
      <p className="mt-2 text-foam/85">{c.text}</p>
      {c.rows && (
        <ul className="mt-4">
          {c.rows.map((row) => (
            <li key={row.label} className="panel-row">
              <button type="button" className="panel-head" onClick={() => onOpenMenu({ category: row.category })}>
                <span>{row.label}</span>
                <span className="text-sm text-glow">{row.picks ? `Ver ${getCategory(row.category).name}` : `Desde ${formatPrice(from(row.category))}`}</span>
              </button>
              {row.picks?.map(byId).map((p) => (
                <button key={p.id} type="button" className="panel-item" onClick={() => onOpenProduct(p)}>
                  <span>{p.name}</span><span className="tabular-nums">{formatPrice(p.price)}</span>
                </button>
              ))}
            </li>
          ))}
        </ul>
      )}
      {!c.rows && <button type="button" className="btn btn-green mt-5" onClick={() => onOpenMenu({})}>Ver carta</button>}
    </section>
  )
}
