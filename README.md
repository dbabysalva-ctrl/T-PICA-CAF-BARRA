# Típica Café Barra — web 3D y carta digital

Demo comercial para la cafetería Típica Café Barra (Ventanilla, Perú). Sitio estático en React + Vite, con una recreación 3D interactiva del salón, landing completa y la carta oficial: 16 categorías y 127 productos. No tiene backend ni base de datos.

## Uso local

Requiere Node.js 20.19 o superior.

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # compara la carta con docs/menu-oficial.md
npm run build     # genera dist/
npm run preview   # sirve dist/ en http://localhost:4173
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Productos, precios, disponibilidad, extras, destacados | `src/data/menu.js` |
| Carta de referencia para `npm test` | `docs/menu-oficial.md` |
| Dirección, teléfono, horarios, redes, reseñas, analítica | `src/data/business.js` |
| Slogan, textos del hero, navegación y SEO | `src/data/brand.js` |
| Mensajes de WhatsApp | `src/utils/whatsapp.js` |
| Colores y tipografía (Tailwind 4 se configura en CSS) | `src/styles/globals.css` |
| Cámaras y puntos interactivos | `src/scenes/sceneState.js` |
| Logo | `src/data/logo.js`, `src/components/Logo.jsx` |

Si cambia un precio, actualiza `menu.js` y `docs/menu-oficial.md`; `npm test` avisa si no coinciden.

Los valores `null` de `business.js` están pendientes de confirmar. Mientras falten los horarios, la web muestra "Consulta nuestros horarios"; las redes no aparecen hasta tener enlace. La lista completa está en [RECURSOS_PENDIENTES.md](RECURSOS_PENDIENTES.md).

## Escena 3D

Toda la geometría y las texturas se generan por código, sin modelos externos. El 3D se descarga aparte y no bloquea la carta.

- Hay tres niveles de calidad según el equipo. Si aun así va lento, baja la resolución y, como último recurso, muestra una imagen fija.
- Las sombras se calculan una vez y el dibujo se detiene al salir de pantalla o abrir la carta.
- Con `prefers-reduced-motion` no hay vapor, partículas ni transiciones.

Parámetros para revisar: `?calidad=low|medium|high`, `?vista=salon|mesa|barra|muro|mural`, `?sin3d` (imagen fija).

## Publicar en Vercel

1. Entra en [vercel.com/new](https://vercel.com/new) con la cuenta de GitHub dueña del repositorio.
2. Importa `T-PICA-CAF-BARRA`. `vercel.json` ya define Vite, `npm run build` y `dist`.
3. Pulsa **Deploy**. No hacen falta variables secretas.
4. Con dominio propio, agrega la variable `SITE_URL` (por ejemplo `https://midominio.pe`) y vuelve a desplegar. Con ella se generan el canonical, Open Graph y el sitemap. Sin ella se usa el dominio de producción de Vercel.

Cada push a `main` publica una versión nueva.

### Cloudflare Pages (alternativa)

Conecta el repositorio en Workers & Pages, elige Vite, comando `npm run build`, salida `dist`, y define `SITE_URL`.

## GitHub

```bash
git add -A
git commit -m "Describe el cambio"
git push origin main
```

## Segunda fase posible (no incluida, se cotiza aparte)

- Panel para editar carta, precios y disponibilidad sin tocar código.
- Base de datos y fotos en Supabase, con usuarios y roles.
- Pedidos en línea o reservas con confirmación.
- Sesión de fotos de producto e integración en la carta.
- Agenda de talleres y eventos.

Los componentes leen la carta a través de `src/data/menuRepository.js`. Para conectar Supabase se cambian esas funciones por consultas y se añaden los estados de carga; el diseño de la carta se conserva.
