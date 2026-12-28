import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SEO } from './src/data/brand.js'
import { BUSINESS, mapsUrl } from './src/data/business.js'
import { MENU_CATEGORIES, MENU_PRODUCTS } from './src/data/menu.js'

// Dominio público (no es secreto). Prioridad: SITE_URL, luego el dominio de producción que define Vercel.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')

function seo() {
  const prices = MENU_PRODUCTS.map((p) => p.price)
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['CafeOrCoffeeShop', 'Restaurant'],
    name: BUSINESS.name,
    description: SEO.description,
    telephone: BUSINESS.phoneInternational,
    address: { '@type': 'PostalAddress', streetAddress: BUSINESS.address.street, addressLocality: BUSINESS.address.district, postalCode: BUSINESS.address.postalCode, addressCountry: BUSINESS.address.countryCode },
    hasMap: mapsUrl,
    servesCuisine: ['Café de especialidad', 'Brunch', 'Peruana'],
    priceRange: `S/ ${Math.min(...prices).toFixed(2)} - S/ ${Math.max(...prices).toFixed(2)}`,
    sameAs: [BUSINESS.googleProfile, ...Object.values(BUSINESS.social).filter(Boolean)],
    ...(site && { url: `${site}/`, image: `${site}/images/og.jpg` }),
    hasMenu: {
      '@type': 'Menu',
      hasMenuSection: MENU_CATEGORIES.map((c) => ({
        '@type': 'MenuSection', name: c.name,
        hasMenuItem: MENU_PRODUCTS.filter((p) => p.category === c.id).map((p) => ({
          '@type': 'MenuItem', name: p.name, ...(p.description && { description: p.description }),
          offers: { '@type': 'Offer', price: p.price.toFixed(2), priceCurrency: 'PEN' },
        })),
      })),
    },
  }
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
  return {
    name: 'tipica-seo',
    transformIndexHtml: () => [
      { tag: 'title', children: SEO.title, injectTo: 'head' },
      meta({ name: 'description', content: SEO.description }),
      meta({ property: 'og:type', content: 'website' }),
      meta({ property: 'og:locale', content: 'es_PE' }),
      meta({ property: 'og:site_name', content: BUSINESS.name }),
      meta({ property: 'og:title', content: SEO.title }),
      meta({ property: 'og:description', content: SEO.description }),
      meta({ property: 'og:image', content: `${site}/images/og.jpg` }),
      meta({ property: 'og:image:width', content: '1200' }),
      meta({ property: 'og:image:height', content: '630' }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
      meta({ name: 'twitter:title', content: SEO.title }),
      meta({ name: 'twitter:description', content: SEO.description }),
      meta({ name: 'twitter:image', content: `${site}/images/og.jpg` }),
      ...(site ? [meta({ property: 'og:url', content: `${site}/` }), { tag: 'link', attrs: { rel: 'canonical', href: `${site}/` }, injectTo: 'head' }] : []),
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(schema).replaceAll('<', '\\u003c'), injectTo: 'head' },
    ],
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}` })
      if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: { chunkSizeWarningLimit: 1100 },
})
