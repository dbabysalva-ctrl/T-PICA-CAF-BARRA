import { BUSINESS } from '../data/business.js'

export const formatPrice = (n) => `S/ ${n.toFixed(2)}`

export const whatsappUrl = (message) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

export function productMessage(product, extras = []) {
  const add = extras.length ? ` con ${extras.map((e) => `${e.name} (+${formatPrice(e.price)})`).join(' y ')}` : ''
  return `Hola, Típica Café Barra. Quisiera consultar por: ${product.name} (${formatPrice(product.price)})${add}.`
}

export const MESSAGES = {
  general: 'Hola, Típica Café Barra. Quisiera reservar o hacer un pedido.',
  reserve: 'Hola, Típica Café Barra. Quisiera consultar disponibilidad para reservar una mesa.',
  hours: 'Hola, Típica Café Barra. ¿Cuál es su horario de atención?',
  workshop: 'Hola, Típica Café Barra. Quisiera información sobre sus talleres y catas de café.',
  group: 'Hola, Típica Café Barra. Quisiera consultar por una reserva grupal o un evento.',
}
