import { useState } from 'react'
import { getCategory } from '../data/menuRepository.js'
import { formatPrice, productMessage, whatsappUrl } from '../utils/whatsapp.js'
import Glyph from './Glyph.jsx'

export function ProductImage({ product, className = '' }) {
  if (product.image) return <img src={product.image} alt={product.name} loading="lazy" decoding="async" className={`product-img object-cover ${className}`} />
  return <span className={`product-img ${className}`}><Glyph name={getCategory(product.category).glyph} /></span>
}

export default function MenuCard({ product, onOpen }) {
  const [open, setOpen] = useState(false)
  const long = product.description.length > 92
  return (
    <li className="menu-card">
      <ProductImage product={product} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h4><button type="button" className="product-name" onClick={() => onOpen(product)}>{product.name}</button></h4>
          <span className="price">{formatPrice(product.price)}</span>
        </div>
        {product.description && <p className={`mt-1 text-[.95rem] leading-snug text-ink/75 ${long && !open ? 'line-clamp-2' : ''}`}>{product.description}</p>}
        <div className="mt-1 flex flex-wrap gap-x-5">
          {long && <button type="button" className="link-sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Ver menos' : 'Ver ingredientes'}</button>}
          {product.available
            ? <a className="link-sm" href={whatsappUrl(productMessage(product))} target="_blank" rel="noreferrer" aria-label={`Consultar ${product.name} por WhatsApp`}>Consultar por WhatsApp</a>
            : <span className="py-2 text-sm">No disponible por ahora</span>}
        </div>
      </div>
    </li>
  )
}
