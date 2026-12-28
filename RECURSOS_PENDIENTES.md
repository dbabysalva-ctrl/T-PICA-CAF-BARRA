# Recursos pendientes

## Datos por confirmar con el cliente

| Dato | Dónde va | Qué muestra la web mientras tanto |
|---|---|---|
| Horarios | `hours` en `src/data/business.js` | "Consulta nuestros horarios", por WhatsApp |
| Instagram, Facebook, TikTok | `social` en `src/data/business.js` | No se muestran |
| Calificación y número de reseñas | `rating` en `src/data/business.js` | 4.6 y 811, según el brief |
| Dominio | variable `SITE_URL` | Dominio de Vercel |
| Analítica | `analytics` en `src/data/business.js` | Desactivada |
| Métodos disponibles (Chemex, V60) y talleres | `src/components/ExperienceSection.jsx` | Texto general, sin precios ni fechas |

## Archivos

| Recurso | Uso | Formato y tamaño | Ruta | Tipo |
|---|---|---|---|---|
| Logo oficial | Cabecera, pie, escena | SVG | `src/data/logo.js`, `public/icons/logo.svg`, `public/favicon.svg` | Vector original |
| Fotos de producto | Carta y destacados | WebP 1200×900 | `public/images/productos/<id>.webp` | Fotografía real |
| Muro verde | Galería | WebP 1400×875 | `public/images/muro.webp` | Fotografía real |
| Barra | Galería | WebP 1400×875 | `public/images/barra.webp` | Fotografía real |
| Mesas | Galería | WebP 1400×875 | `public/images/mesa.webp` | Fotografía real |
| Mural | Galería y textura 3D | WebP 2048×737 | `public/images/mural.webp` | Fotografía real |
| Talleres y comunidad | Experiencias | WebP 1600×1000 | `public/images/eventos/` | Fotografía real, con permiso de quienes aparezcan |

El logo actual es un trazado vectorial hecho a partir de la imagen suministrada, sin su decoración navideña. Hay que sustituirlo por el archivo original.

Para poner la foto de un producto, copia el archivo y cambia su `image` en `src/data/menu.js`, por ejemplo `'/images/productos/hamburguesas-nusta.webp'`. Las imágenes de la galería se cambian en `src/components/Gallery.jsx`; al usar fotos reales, retira el aviso de recreación 3D.

La escena no necesita modelos ni texturas externas. El mural 3D es una ilustración propia, no una copia del mural del local.

## Prompts sugeridos

Solo para bocetos internos. No deben publicarse como si fueran fotos reales del local o de sus platos.

- **Producto:** "Fotografía gastronómica de [producto con sus ingredientes de la carta], mesa de roble cálido, fondo marrón espresso desenfocado, luz ámbar lateral, 50 mm, sin texto."
- **Ambiente:** "Interior de cafetería cálida, muro vertical de plantas, sofá corrido oscuro, mesas de roble, sillas negras de metal, lámparas esféricas ámbar, sin personas, sin texto."
