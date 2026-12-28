// Datos del negocio. null = pendiente de confirmar por el cliente (la web lo muestra como consulta).
export const BUSINESS = {
  name: 'Típica Café Barra',
  address: { street: 'Av. Pedro Beltrán 331', district: 'Ventanilla', postalCode: '07051', country: 'Perú', countryCode: 'PE' },
  phoneDisplay: '924 976 660',
  phoneInternational: '+51924976660',
  whatsapp: '51924976660',
  googleProfile: 'https://www.google.com/search?kgmid=%2Fg%2F11fy4n5k40',
  rating: { value: 4.6, max: 5, count: 811 },

  // Ejemplo: [{ days: 'Lunes a viernes', hours: '8:00 – 22:00' }]
  hours: null,
  // Ejemplo: { instagram: 'https://…', facebook: 'https://…', tiktok: 'https://…' }
  social: { instagram: null, facebook: null, tiktok: null },
  // Script de analítica sin cookies, p. ej. { src: 'https://plausible.io/js/script.js', domain: 'midominio.pe' }
  analytics: null,
}

export const fullAddress = `${BUSINESS.address.street}, ${BUSINESS.address.district} ${BUSINESS.address.postalCode}, ${BUSINESS.address.country}`
const place = encodeURIComponent(`${BUSINESS.name}, ${fullAddress}`)
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place}`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place}`
