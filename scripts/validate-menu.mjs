// Compara src/data/menu.js con docs/menu-oficial.md: categorías, nombres, precios, textos y extras.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { MENU_CATEGORIES, MENU_GROUPS, MENU_PRODUCTS } from '../src/data/menu.js'
import { searchMenu } from '../src/data/menuRepository.js'
import { formatPrice, productMessage, whatsappUrl } from '../src/utils/whatsapp.js'

const md = fs.readFileSync(new URL('../docs/menu-oficial.md', import.meta.url), 'utf8')
const official = md.split(/^## /m).slice(1).map((block) => {
  const [name, ...lines] = block.trim().split('\n')
  const items = lines.filter((l) => l.startsWith('- ')).map((l) => {
    const [, title, rest] = l.match(/^- \*\*(.+?)\*\*:\s*(.*)$/)
    const price = rest.match(/S\/ ([\d.]+)$/)
    return { name: title, price: price ? Number(price[1]) : null, description: rest.replace(/\s*S\/ [\d.]+$/, '') }
  })
  return { name: name.trim(), note: lines.filter((l) => l.trim() && !l.startsWith('- ')).join(' '), items }
})

assert.deepEqual(MENU_CATEGORIES.map((c) => c.name), official.map((c) => c.name), 'categorías')
let count = 0
for (const cat of official) {
  const mine = MENU_CATEGORIES.find((c) => c.name === cat.name)
  assert.equal(mine.note, cat.note, `nota de ${cat.name}`)
  assert.ok(MENU_GROUPS.some((g) => g.id === mine.group), `grupo de ${cat.name}`)
  const common = cat.note.match(/^Todos S\/ ([\d.]+)/)
  const products = MENU_PRODUCTS.filter((p) => p.category === mine.id)
  assert.deepEqual(products.map((p) => p.name), cat.items.map((i) => i.name), `productos de ${cat.name}`)
  cat.items.forEach((item, i) => {
    assert.equal(products[i].price, item.price ?? Number(common[1]), `precio de ${item.name}`)
    assert.equal(products[i].description.toLowerCase(), item.description.toLowerCase(), `descripción de ${item.name}`)
    count++
  })
  const surcharge = [...cat.note.matchAll(/(?:Más|Por) S\/ ([\d.]+)/g)].map((m) => Number(m[1]))
  assert.equal(mine.extras.length > 0, surcharge.length > 0, `extras de ${cat.name}`)
  mine.extras.forEach((e) => assert.equal(e.price, surcharge[0], `extra ${e.name}`))
}
assert.equal(MENU_PRODUCTS.length, count)
assert.equal(new Set(MENU_PRODUCTS.map((p) => p.id)).size, count, 'ids duplicados')

for (const product of MENU_PRODUCTS) {
  const url = new URL(whatsappUrl(productMessage(product)))
  assert.equal(url.origin + url.pathname, 'https://wa.me/51924976660')
  assert.ok(url.searchParams.get('text').includes(product.name), `WhatsApp de ${product.name}`)
}
assert.equal(formatPrice(7.5), 'S/ 7.50')
assert.equal(searchMenu({ query: 'maracuya' }).length, MENU_PRODUCTS.filter((p) => /maracuy/i.test(p.name + p.description)).length)
assert.ok(searchMenu({ query: 'ñusta' }).length === 1)

console.log(`Carta válida: ${official.length} categorías, ${count} productos; precios, textos, extras y enlaces coinciden.`)
