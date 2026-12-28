import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { BRAND } from '../data/brand.js'
import { FILTERS, getCategories, getCategory, getGroups, searchMenu } from '../data/menuRepository.js'
import { formatPrice, productMessage, whatsappUrl } from '../utils/whatsapp.js'
import { prefersReducedMotion } from '../utils/performance.js'
import Dialog from './Dialog.jsx'
import MenuCard, { ProductImage } from './MenuCard.jsx'

const PRICES = [10, 20, 30]

function ProductView({ product, onBack }) {
  const [chosen, setChosen] = useState([])
  const heading = useRef(null)
  const category = getCategory(product.category)
  useEffect(() => heading.current.focus(), [])
  const extras = product.extras.filter((e) => chosen.includes(e.id))
  return (
    <div className="menu-scroll p-5 sm:p-8">
      <button type="button" className="link-sm" onClick={onBack}>Volver a la carta</button>
      <div className="mt-3 grid gap-7 sm:grid-cols-[minmax(0,240px)_1fr]">
        <ProductImage product={product} className="is-large" />
        <div>
          <p className="text-wood-deep">{category.name}</p>
          <h3 ref={heading} tabIndex={-1} className="mt-1 font-display text-3xl leading-tight outline-none">{product.name}</h3>
          <p className="price mt-3 text-xl">{formatPrice(product.price)}</p>
          {product.description && <p className="mt-4 leading-relaxed">{product.description}</p>}
          {category.id === 'hamburguesas' && <p className="mt-3 text-[.95rem] text-ink/75">{category.note}</p>}
          {product.extras.length > 0 && (
            <fieldset className="mt-6">
              <legend className="font-semibold">Adicionales, aparte del precio base</legend>
              {product.extras.map((e) => (
                <label key={e.id} className="extra">
                  <input type="checkbox" checked={chosen.includes(e.id)} onChange={() => setChosen((c) => (c.includes(e.id) ? c.filter((x) => x !== e.id) : [...c, e.id]))} />
                  <span className="flex-1">{e.name}</span><span className="tabular-nums">+ {formatPrice(e.price)}</span>
                </label>
              ))}
            </fieldset>
          )}
          {product.available
            ? <a className="btn btn-green mt-6" href={whatsappUrl(productMessage(product, extras))} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>
            : <p className="mt-6 font-semibold">No disponible por ahora</p>}
          <p className="mt-6 text-[.95rem] text-ink/75">{BRAND.allergy}</p>
        </div>
      </div>
    </div>
  )
}

function MenuBody({ initial, onClose }) {
  const [group, setGroup] = useState(initial.category ? getCategory(initial.category).group : initial.group ?? null)
  const [category, setCategory] = useState(initial.category ?? null)
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState(null)
  const [maxPrice, setMaxPrice] = useState(null)
  const [product, setProduct] = useState(initial.product ?? null)
  const list = useRef(null)
  const saved = useRef(0)

  const results = useMemo(() => searchMenu({ query, group, category, tag, maxPrice }), [query, group, category, tag, maxPrice])
  const sections = getCategories().map((c) => ({ c, items: results.filter((p) => p.category === c.id) })).filter((s) => s.items.length)
  const sub = getCategories(group)

  useEffect(() => {
    if (product || !list.current) return
    list.current.scrollTop = saved.current
    saved.current = 0
    if (prefersReducedMotion()) return
    const t = gsap.fromTo(list.current, { opacity: 0.2, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'all' })
    return () => t.revert()
  }, [group, category, tag, maxPrice, product])

  const reset = () => { setQuery(''); setGroup(null); setCategory(null); setTag(null); setMaxPrice(null) }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 px-5 pt-4 sm:px-8 sm:pt-6">
        <h2 className="font-display text-3xl">Carta</h2>
        <button type="button" className="btn-text text-ink" onClick={onClose}>Cerrar</button>
      </div>
      {product ? <ProductView key={product.id} product={product} onBack={() => setProduct(null)} /> : (
        <>
          <div className="menu-controls">
            <label className="block">
              <span className="sr-only">Buscar en la carta</span>
              <input type="search" className="search" placeholder="Busca un plato, bebida o ingrediente" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="tabs" role="group" aria-label="Secciones">
              {[{ id: null, name: 'Todo' }, ...getGroups()].map((g) => (
                <button key={g.id ?? 'todo'} type="button" aria-pressed={group === g.id} onClick={() => { setGroup(g.id); setCategory(null) }}>{g.name}</button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <select aria-label="Categoría" className="select" value={category ?? ''} onChange={(e) => setCategory(e.target.value || null)}>
                <option value="">Todas las categorías</option>
                {sub.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select aria-label="Filtro" className="select" value={tag ?? ''} onChange={(e) => setTag(e.target.value || null)}>
                <option value="">Sin filtro</option>
                {FILTERS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
              </select>
              <select aria-label="Precio máximo" className="select" value={maxPrice ?? ''} onChange={(e) => setMaxPrice(Number(e.target.value) || null)}>
                <option value="">Cualquier precio</option>
                {PRICES.map((n) => <option key={n} value={n}>Hasta {formatPrice(n)}</option>)}
              </select>
            </div>
          </div>
          <div ref={list} className="menu-scroll px-5 pb-10 sm:px-8">
            <p className="pt-4 text-[.95rem]"><strong className="font-semibold">Alergias:</strong> {BRAND.allergy}</p>
            <p className="mt-2 text-sm text-ink/70" role="status">{results.length === 1 ? '1 producto' : `${results.length} productos`}</p>
            {sections.map(({ c, items }) => (
              <section key={c.id} aria-labelledby={`cat-${c.id}`} className="pt-7">
                <h3 id={`cat-${c.id}`} className="font-display text-2xl">{c.name}</h3>
                {c.note && <p className="mt-1 text-[.95rem] text-wood-deep">{c.note}</p>}
                <ul className="mt-2 grid gap-x-10 lg:grid-cols-2">
                  {items.map((p) => <MenuCard key={p.id} product={p} onOpen={(x) => { saved.current = list.current.scrollTop; setProduct(x) }} />)}
                </ul>
              </section>
            ))}
            {!results.length && (
              <div className="py-14">
                <p className="font-display text-xl">No encontramos productos con esa búsqueda.</p>
                <button type="button" className="btn btn-green mt-4" onClick={reset}>Ver toda la carta</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

/** request: null (cerrada) o { group?, category?, product? } */
export default function MenuDrawer({ request, onClose }) {
  return (
    <Dialog open={Boolean(request)} onClose={onClose} className="menu-drawer" label="Carta de Típica Café Barra">
      {request && <MenuBody initial={request} onClose={onClose} />}
    </Dialog>
  )
}
