import { BRAND } from '../data/brand.js'
import { getCategories, getCategory, getFeatured, getProducts } from '../data/menuRepository.js'
import { formatPrice } from '../utils/whatsapp.js'
import Glyph from './Glyph.jsx'

export default function MenuSection({ onOpenMenu, onOpenProduct }) {
  return (
    <section id="carta" className="section bg-foam text-ink">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-lg reveal">La carta estrella</h2>
          <button type="button" className="btn btn-green" onClick={() => onOpenMenu({})}>Abrir la carta completa</button>
        </div>
        <ul className="featured">
          {getFeatured().map((p) => (
            <li key={p.id} className="reveal">
              <button type="button" className="feature" onClick={() => onOpenProduct(p)}>
                {p.image ? <img src={p.image} alt="" loading="lazy" className="feature-art object-cover" /> : <span className="feature-art"><Glyph name={getCategory(p.category).glyph} /></span>}
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-xl leading-tight">{p.name}</span>
                  <span className="price">{formatPrice(p.price)}</span>
                </span>
                <span className="line-clamp-2 text-[.95rem] leading-snug text-ink/75">{p.description || getCategory(p.category).name}</span>
              </button>
            </li>
          ))}
        </ul>
        <h3 className="mt-16 font-display text-2xl">Todas las categorías</h3>
        <ul className="cat-index">
          {getCategories().map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => onOpenMenu({ category: c.id })}>
                <span>{c.name}</span><span className="tabular-nums text-ink/65">{getProducts(c.id).length}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[60ch]">{BRAND.allergy}</p>
      </div>
    </section>
  )
}
