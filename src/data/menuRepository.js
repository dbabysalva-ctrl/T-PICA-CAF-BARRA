// Única puerta de acceso a la carta. En una segunda fase, estas funciones pueden
// leer de una API o base de datos sin tocar los componentes.
import { MENU_CATEGORIES, MENU_GROUPS, MENU_PRODUCTS } from './menu.js'

export const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

const categoryById = new Map(MENU_CATEGORIES.map((c) => [c.id, c]))
const index = MENU_PRODUCTS.map((product) => ({ product, text: normalize(`${product.name} ${product.description}`) }))

export const FILTERS = [
  { id: 'destacado', label: 'Destacados' },
  { id: 'para-compartir', label: 'Para compartir' },
  { id: 'con-papas', label: 'Con papas' },
  { id: 'incluye-cafe', label: 'Incluye café' },
  { id: 'bebida-fria', label: 'Bebidas frías' },
]

export const getGroups = () => MENU_GROUPS
export const getCategories = (group) => (group ? MENU_CATEGORIES.filter((c) => c.group === group) : MENU_CATEGORIES)
export const getCategory = (id) => categoryById.get(id)
export const getProducts = (category) => (category ? MENU_PRODUCTS.filter((p) => p.category === category) : MENU_PRODUCTS)
export const getFeatured = () => MENU_PRODUCTS.filter((p) => p.tags.includes('destacado'))

export function searchMenu({ query = '', group = null, category = null, tag = null, maxPrice = null } = {}) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return index
    .filter(({ product, text }) =>
      words.every((word) => text.includes(word)) &&
      (!group || categoryById.get(product.category).group === group) &&
      (!category || product.category === category) &&
      (!tag || product.tags.includes(tag)) &&
      (!maxPrice || product.price <= maxPrice))
    .map(({ product }) => product)
}
