// Carta oficial de Típica Café Barra. Única fuente de datos de la carta en la web.
// Editar aquí cambia la carta, el buscador, los destacados, WhatsApp y los datos SEO.
// Los componentes no leen este archivo directamente: usan src/data/menuRepository.js.
// `npm test` compara este archivo con docs/menu-oficial.md.

export const MENU_GROUPS = [
  { id: 'cafe', name: 'Café de Especialidad' },
  { id: 'saladitos-burgers', name: 'Saladitos & Burgers' },
  { id: 'pokebowls', name: 'Poke Bowls' },
  { id: 'postres', name: 'Postres' },
  { id: 'desayunos', name: 'Desayunos' },
  { id: 'fondos', name: 'Restauradores' },
  { id: 'bebidas', name: 'Otras bebidas' },
]

const EXTRAS = {
  "waffles-creps": [
    { id: "bola-de-helado", name: "Bola de helado", price: 8 },
  ],
  "espresso-bar": [
    { id: "leche-almendra", name: "Cambio a leche de almendra", price: 3 },
    { id: "leche-coco", name: "Cambio a leche de coco", price: 3 },
  ],
  "iced-coffees": [
    { id: "chantilly", name: "Chantilly", price: 3 },
  ],
  "smoothies": [
    { id: "chispas-chocolate", name: "Topping: chispas de chocolate", price: 1 },
    { id: "chin-chin", name: "Topping: Chin Chin", price: 1 },
  ],
  "frappes": [
    { id: "chispas-chocolate", name: "Topping: chispas de chocolate", price: 1 },
    { id: "chin-chin", name: "Topping: Chin Chin", price: 1 },
  ],
}

export const MENU_CATEGORIES = [
  { id: "saladitos", name: "Saladitos", group: "saladitos-burgers", glyph: "sandwich", note: "", extras: EXTRAS["saladitos"] ?? [] },
  { id: "pokebowls", name: "Pokebowls", group: "pokebowls", glyph: "bowl", note: "", extras: EXTRAS["pokebowls"] ?? [] },
  { id: "hamburguesas", name: "Hamburguesas", group: "saladitos-burgers", glyph: "burger", note: "Todas incluyen pan de hamburguesa de la casa, salsa base, lechuga, tomate y 170 gr de hamburguesa artesanal, salvo se indique lo contrario.", extras: EXTRAS["hamburguesas"] ?? [] },
  { id: "sandwich-matutinos", name: "Sándwich Matutinos", group: "desayunos", glyph: "sandwich", note: "", extras: EXTRAS["sandwich-matutinos"] ?? [] },
  { id: "combos-matutinos", name: "Combos Matutinos", group: "desayunos", glyph: "plate", note: "", extras: EXTRAS["combos-matutinos"] ?? [] },
  { id: "waffles-creps", name: "Waffles & Creps", group: "postres", glyph: "waffle", note: "Todos S/ 22. Más S/ 8 agrega una bola de helado.", extras: EXTRAS["waffles-creps"] ?? [] },
  { id: "antojitos-para-compartir", name: "Antojitos (para compartir)", group: "saladitos-burgers", glyph: "share", note: "", extras: EXTRAS["antojitos-para-compartir"] ?? [] },
  { id: "restauradores", name: "Restauradores", group: "fondos", glyph: "plate", note: "", extras: EXTRAS["restauradores"] ?? [] },
  { id: "espresso-bar", name: "Espresso Bar", group: "cafe", glyph: "cup", note: "Por S/ 3 cambiar la leche por leche de almendra o de coco.", extras: EXTRAS["espresso-bar"] ?? [] },
  { id: "iced-coffees", name: "Iced Coffees", group: "cafe", glyph: "glass", note: "Más S/ 3 agrega chantilly.", extras: EXTRAS["iced-coffees"] ?? [] },
  { id: "iced-tea", name: "Iced Tea", group: "bebidas", glyph: "glass", note: "", extras: EXTRAS["iced-tea"] ?? [] },
  { id: "frozen", name: "Frozen", group: "bebidas", glyph: "glass", note: "", extras: EXTRAS["frozen"] ?? [] },
  { id: "smoothies", name: "Smoothies", group: "bebidas", glyph: "glass", note: "Más S/ 1 agrega topping: chispas de chocolate o Chin Chin.", extras: EXTRAS["smoothies"] ?? [] },
  { id: "frappes", name: "Frappes", group: "bebidas", glyph: "glass", note: "Más S/ 1 agrega topping: chispas de chocolate o Chin Chin.", extras: EXTRAS["frappes"] ?? [] },
  { id: "jugos", name: "Jugos", group: "bebidas", glyph: "glass", note: "", extras: EXTRAS["jugos"] ?? [] },
  { id: "infusiones-tipica", name: "Infusiones Típica", group: "bebidas", glyph: "cup", note: "", extras: EXTRAS["infusiones-tipica"] ?? [] },
]

// image: ruta en /public/images/productos/ o null (muestra un placeholder de marca).
// available: false oculta el botón de consulta y marca el producto como no disponible.
const p = (id, name, category, price, description, tags) => ({
  id, name, category, price, description, tags,
  image: null,
  available: true,
  extras: EXTRAS[category] ?? [],
})

export const MENU_PRODUCTS = [
  // Saladitos
  p("saladitos-mixto-completo", "Mixto Completo", "saladitos", 14, "Pan pullman, jamón, queso y huevo frito.", []),
  p("saladitos-triple-de-palta", "Triple de palta", "saladitos", 16, "Pan pullman, jamón, queso y palta bañada en mayonesa.", ["destacado"]),
  p("saladitos-triple-de-pollo", "Triple de pollo", "saladitos", 16, "Pan pullman, jamón, queso y pollo deshilachado bañado en mayonesa.", []),
  p("saladitos-sandwich-de-pollo-deshilachado", "Sandwich de pollo deshilachado", "saladitos", 22, "Croissant, lechuga, apio y pollo deshilachado con mayonesa casera y papas fritas.", ["con-papas"]),
  p("saladitos-salchitipica", "Salchitípica", "saladitos", 22, "Frankfurter, chorizo, huevo frito, papas fritas y ensalada.", ["con-papas"]),
  p("saladitos-sandwich-de-lomito", "Sandwich de lomito", "saladitos", 28, "Pan francés, lomito saltado con papas.", ["con-papas"]),
  // Pokebowls
  p("pokebowls-pokebowl-clasico", "Pokebowl clásico", "pokebowls", 16, "Lechuga, tomate, pepino, zanahoria rayada y palta.", []),
  p("pokebowls-pokebowl-de-fruta", "Pokebowl de fruta", "pokebowls", 20, "Piña, fresa, papaya, plátano, yogurt griego, granola y miel.", []),
  p("pokebowls-pokebowl-griego", "Pokebowl Griego", "pokebowls", 24, "Lechuga, tomate, tocino, crutones, huevo sancochado, filete troceado y aliño griego.", []),
  p("pokebowls-pokebowl-granjera", "Pokebowl Granjera", "pokebowls", 26, "Lechuga, tomate, pepino, choclo, cebolla, palta, tocino y filete anticuchero troceado.", ["destacado"]),
  // Hamburguesas
  p("hamburguesas-nusta", "Ñusta", "hamburguesas", 28, "Queso dambo y papas fritas.", ["con-papas", "destacado"]),
  p("hamburguesas-royal", "Royal", "hamburguesas", 28, "Queso, huevo frito y papas fritas.", ["con-papas"]),
  p("hamburguesas-criolla", "Criolla", "hamburguesas", 28, "Sarsa criolla, hilos de camote crocantes y papas fritas.", ["con-papas"]),
  p("hamburguesas-a-lo-pobre", "A lo Pobre", "hamburguesas", 28, "Huevo frito, plátano bizcocho y papas fritas.", ["con-papas"]),
  p("hamburguesas-sweet-burger", "Sweet Burger", "hamburguesas", 28, "Tocino crocante bañado en BBQ casera y papas fritas.", ["con-papas"]),
  p("hamburguesas-crispy-burger", "Crispy Burger", "hamburguesas", 25, "Pan de hamburguesa de la casa, salsa base, lechuga, tomate, filete de pollo empanizado al panko y papas fritas.", ["con-papas"]),
  // Sándwich Matutinos
  p("sandwich-matutinos-chicharron", "Chicharrón", "sandwich-matutinos", 22, "Pan francés, camote frito, chicharrón, acompañado de salsa criolla y café.", ["incluye-cafe"]),
  p("sandwich-matutinos-sandwich-de-trucha", "Sándwich de Trucha", "sandwich-matutinos", 23, "Pan francés, trozos de trucha, salsa base y salsa criolla, acompañado de café.", ["incluye-cafe"]),
  p("sandwich-matutinos-sandwich-de-pavo", "Sándwich de pavo", "sandwich-matutinos", 22, "Pan francés, filete de pavo, salsa base y salsa criolla, acompañado de café.", ["incluye-cafe"]),
  p("sandwich-matutinos-toston-de-palta", "Tostón de palta", "sandwich-matutinos", 23, "Tostones de palta con tomate, huevo frito y tocino, acompañado de café.", ["incluye-cafe"]),
  p("sandwich-matutinos-lomito", "Lomito", "sandwich-matutinos", 28, "Lomito salteado acompañado de pan francés y café.", ["incluye-cafe"]),
  // Combos Matutinos
  p("combos-matutinos-americano", "Americano", "combos-matutinos", 23, "Huevo revueltos u omelette, tostadas, tocino, jugo del día y café.", ["incluye-cafe"]),
  p("combos-matutinos-mixto-completo", "Mixto completo", "combos-matutinos", 23, "Pan de molde, jamón, queso, huevo frito, jugo del día y café.", ["incluye-cafe"]),
  p("combos-matutinos-huachana", "Huachana", "combos-matutinos", 23, "Salchicha huachana con huevos revueltos, pan francés, jugo del día y café.", ["incluye-cafe"]),
  p("combos-matutinos-waffles", "Waffles", "combos-matutinos", 38, "Waffle americano, waffle típica o waffle dulce, jugo del día y café.", ["incluye-cafe"]),
  p("combos-matutinos-tortitas-de-choclo", "Tortitas de choclo", "combos-matutinos", 16, "Tortitas de choclo con chalaquita, acompañadas de café.", ["incluye-cafe"]),
  // Waffles & Creps
  p("waffles-creps-waffle-clasico", "Waffle Clásico", "waffles-creps", 22, "Masa de vainilla, fresa, plátano, fudge, miel, galleta Oreo y chantilly.", []),
  p("waffles-creps-waffle-tipica", "Waffle Típica", "waffles-creps", 22, "Masa típica, fresa, plátano, fudge, miel y chantilly.", ["destacado"]),
  p("waffles-creps-waffle-fiesta", "Waffle Fiesta", "waffles-creps", 22, "Masa de vainilla, fudge, galleta Oreo, chin chin y chantilly.", []),
  p("waffles-creps-waffle-americano", "Waffle Americano", "waffles-creps", 22, "Masa de vainilla, tocino y huevos fritos.", []),
  p("waffles-creps-creps-dulce", "Creps dulce", "waffles-creps", 22, "Masa de vainilla, Nutella, fresa, plátano y chantilly.", []),
  // Antojitos (para compartir)
  p("antojitos-para-compartir-tostones", "Tostones", "antojitos-para-compartir", 21, "Pan campesino, crema de palta, tomate, tocino y huevo frito, inglesa o escalfado.", ["para-compartir"]),
  p("antojitos-para-compartir-tequenos-clasicos", "Tequeños clásicos", "antojitos-para-compartir", 22, "Masa primavera rellena de jamón inglés y queso dambo. 6 unid.", ["para-compartir", "destacado"]),
  p("antojitos-para-compartir-tequenos-de-lomo", "Tequeños de lomo", "antojitos-para-compartir", 25, "Masa primavera rellena de carne, cebolla y ají amarillo picado, bañados en mezcla de saltados. 6 unid.", ["para-compartir"]),
  p("antojitos-para-compartir-quesadillas", "Quesadillas", "antojitos-para-compartir", 28, "Rellenas de jamón inglés y queso mozzarella, acompañadas de guacamole. 8 unid.", ["para-compartir"]),
  p("antojitos-para-compartir-quesadillas-bbq", "Quesadillas BBQ", "antojitos-para-compartir", 30, "Rellenas de jamón inglés, queso mozzarella y pollo deshilachado, bañadas en salsa BBQ y acompañadas de guacamole. 8 unid.", ["para-compartir"]),
  p("antojitos-para-compartir-alitas-fritas", "Alitas fritas", "antojitos-para-compartir", 30, "Acompañadas de salsa linguini y papas fritas. 6 unid.", ["con-papas", "para-compartir"]),
  p("antojitos-para-compartir-alitas-bbq", "Alitas BBQ", "antojitos-para-compartir", 30, "Bañadas en salsa BBQ casera, acompañadas de salsa linguini y papas fritas. 6 unid.", ["con-papas", "para-compartir"]),
  p("antojitos-para-compartir-alitas-buffalo", "Alitas Buffalo", "antojitos-para-compartir", 30, "Bañadas en salsa buffalo picante, acompañadas de salsa linguini y papas fritas. 6 unid.", ["con-papas", "para-compartir"]),
  p("antojitos-para-compartir-alitas-acevichadas", "Alitas Acevichadas", "antojitos-para-compartir", 30, "Bañadas en salsa nikkei acevichada, acompañadas de salsa linguini y papas fritas. 6 unid.", ["con-papas", "para-compartir"]),
  p("antojitos-para-compartir-pollo-crispy", "Pollo Crispy", "antojitos-para-compartir", 30, "Trozos de pollo al panko, acompañados de papas fritas.", ["con-papas", "para-compartir"]),
  p("antojitos-para-compartir-club-sandwich", "Club Sándwich", "antojitos-para-compartir", 33, "Pan pullman, tomate, jamón, queso, huevo frito, tocino, pollo deshilachado, mayonesa casera y papas fritas.", ["con-papas", "para-compartir"]),
  // Restauradores
  p("restauradores-pechuga-a-la-plancha", "Pechuga a la plancha", "restauradores", 25, "150 gr de pechuga anticuchera, ensalada y porción de papas fritas.", ["con-papas"]),
  p("restauradores-tallarin-saltado-de-pollo", "Tallarín Saltado de pollo", "restauradores", 27, "Pasta, pollo en trozos, cebolla, tomate, ají amarillo, culantro y cebolla china.", []),
  p("restauradores-pechuga-con-arroz", "Pechuga con arroz", "restauradores", 28, "150 gr de pechuga anticuchera, ensalada, arroz y porción de papas fritas.", ["con-papas"]),
  p("restauradores-milanesa-tipica", "Milanesa Típica", "restauradores", 28, "Filete de pollo empanizado en panko, ensalada y porción de papas fritas.", ["con-papas"]),
  p("restauradores-pollo-saltado", "Pollo Saltado", "restauradores", 29, "Pollo en trozos, tomate, cebolla, culantro, ají amarillo, arroz y porción de papas fritas.", ["con-papas"]),
  p("restauradores-trucha", "Trucha", "restauradores", 30, "150 gr de filete de trucha acompañado de ensalada cocida, yuca frita o porción de papas fritas.", ["con-papas"]),
  p("restauradores-fetuccini-c-filete-o-bistec", "Fetuccini c/ Filete o Bistec", "restauradores", 30, "Fetuccini bañado en crema huancaína, acompañado de 150 gr de filete o bistec.", []),
  p("restauradores-chaufa-burger", "Chaufa Burger", "restauradores", 30, "Arroz chaufa, plátano bizcocho, huevo frito y 180 gr de hamburguesa casera.", []),
  p("restauradores-tallarin-saltado-con-lomo-fino", "Tallarín saltado con lomo fino", "restauradores", 38, "Pasta, trozos de lomo fino, cebolla, tomate, ají amarillo, culantro y cebolla china.", []),
  p("restauradores-fetuccini-a-la-huancaina-con-lomo-fino", "Fetuccini a la huancaína con lomo fino", "restauradores", 46, "Fetuccini bañado en crema huancaína, acompañado de trozos de lomo fino salteados con tomate, cebolla y ají amarillo.", []),
  p("restauradores-lomo-fino-saltado", "Lomo fino saltado", "restauradores", 48, "Lomo fino en trozos, cebolla, tomate, ají amarillo, mezcla típica, arroz y porción de papas fritas.", ["con-papas", "destacado"]),
  // Espresso Bar
  p("espresso-bar-espresso", "Espresso", "espresso-bar", 6, "Corto y consistente.", []),
  p("espresso-bar-doppio", "Doppio", "espresso-bar", 6, "Espresso doble.", []),
  p("espresso-bar-espresso-macchiato", "Espresso Macchiato", "espresso-bar", 6, "Espresso con espuma de leche.", []),
  p("espresso-bar-espresso-cortado", "Espresso Cortado", "espresso-bar", 6, "Espresso con leche texturizada (4 oz).", []),
  p("espresso-bar-americano", "Americano", "espresso-bar", 7, "Doble espresso y agua.", []),
  p("espresso-bar-americano-cortado", "Americano Cortado", "espresso-bar", 7.5, "Doble espresso, agua y poca leche.", []),
  p("espresso-bar-capuccino", "Capuccino", "espresso-bar", 8, "Espresso y leche texturizada (6 oz).", ["destacado"]),
  p("espresso-bar-flat-white", "Flat White", "espresso-bar", 9.5, "Doble espresso y leche texturizada.", []),
  p("espresso-bar-latte", "Latte", "espresso-bar", 9, "Espresso y leche texturizada (8 oz).", []),
  p("espresso-bar-caramel", "Caramel", "espresso-bar", 10, "Espresso, caramelo y leche texturizada (8 oz).", []),
  p("espresso-bar-cacaoccino", "Cacaoccino", "espresso-bar", 10, "Espresso, cacao y leche texturizada (8 oz).", []),
  p("espresso-bar-vainilla", "Vainilla", "espresso-bar", 10, "Espresso, vainilla y leche texturizada (8 oz).", []),
  // Iced Coffees
  p("iced-coffees-iced-espresso", "Iced espresso", "iced-coffees", 9, "", ["bebida-fria"]),
  p("iced-coffees-iced-americano", "Iced americano", "iced-coffees", 9, "", ["bebida-fria"]),
  p("iced-coffees-iced-latte", "Iced latte", "iced-coffees", 11, "", ["bebida-fria"]),
  p("iced-coffees-iced-mocaccino", "Iced mocaccino", "iced-coffees", 12, "", ["bebida-fria"]),
  p("iced-coffees-coldbrew-on-the-rock", "Coldbrew on the rock", "iced-coffees", 13, "", ["bebida-fria"]),
  p("iced-coffees-coldbrew-tipica", "Coldbrew típica", "iced-coffees", 15, "", ["bebida-fria", "destacado"]),
  p("iced-coffees-orange-coffee", "Orange coffee", "iced-coffees", 16, "", ["bebida-fria"]),
  p("iced-coffees-tropical-coffee", "Tropical coffee", "iced-coffees", 16, "", ["bebida-fria"]),
  p("iced-coffees-coffee-mule", "Coffee Mule", "iced-coffees", 16, "", ["bebida-fria"]),
  p("iced-coffees-coffee-soda", "Coffee Soda", "iced-coffees", 16, "", ["bebida-fria"]),
  p("iced-coffees-mocktail-presidencial", "Mocktail presidencial", "iced-coffees", 18, "", ["bebida-fria"]),
  // Iced Tea
  p("iced-tea-iced-tea-clasico", "Iced Tea Clásico", "iced-tea", 16, "Infusión de té negro, zumo de limón, jarabe simple y evervess.", ["bebida-fria"]),
  p("iced-tea-iced-tea-de-fresa", "Iced Tea de Fresa", "iced-tea", 16, "Infusión de té negro, dash de limón, zumo de fresa, jarabe simple y evervess.", ["bebida-fria"]),
  p("iced-tea-iced-tea-de-frutos-rojos", "Iced Tea de Frutos Rojos", "iced-tea", 16, "Infusión de té negro, frutos rojos, dash de limón, jarabe simple y evervess.", ["bebida-fria"]),
  p("iced-tea-iced-tea-de-maracuya", "Iced Tea de Maracuyá", "iced-tea", 16, "Infusión de té negro, zumo de maracuyá, jarabe simple y evervess.", ["bebida-fria"]),
  p("iced-tea-iced-tea-de-naranja", "Iced Tea de Naranja", "iced-tea", 16, "Infusión de té negro, dash de limón, zumo de naranja, jarabe simple y evervess.", ["bebida-fria"]),
  // Frozen
  p("frozen-limon-clasico", "Limón clásico", "frozen", 13, "", ["bebida-fria"]),
  p("frozen-limon-con-granadina", "Limón con granadina", "frozen", 13, "", ["bebida-fria"]),
  p("frozen-limon-con-hierba-buena", "Limón con hierba buena", "frozen", 13, "", ["bebida-fria"]),
  p("frozen-limon-con-licor-de-menta", "Limón con licor de menta", "frozen", 13, "", ["bebida-fria"]),
  p("frozen-fresa", "Fresa", "frozen", 14, "", ["bebida-fria"]),
  p("frozen-pina", "Piña", "frozen", 14, "", ["bebida-fria"]),
  p("frozen-maracuya", "Maracuyá", "frozen", 15, "", ["bebida-fria"]),
  p("frozen-mango", "Mango", "frozen", 15, "", ["bebida-fria"]),
  p("frozen-maracumango", "Maracumango", "frozen", 15, "", ["bebida-fria"]),
  p("frozen-lucuma-con-leche", "Lúcuma con leche", "frozen", 15, "", ["bebida-fria"]),
  p("frozen-limon-con-frutos-rojos", "Limón con frutos rojos", "frozen", 15, "", ["bebida-fria"]),
  // Smoothies
  p("smoothies-smoothie-de-fresa", "Smoothie de fresa", "smoothies", 17, "", ["bebida-fria"]),
  p("smoothies-smoothie-de-lucuma", "Smoothie de lúcuma", "smoothies", 17, "", ["bebida-fria"]),
  p("smoothies-smoothie-de-mango", "Smoothie de mango", "smoothies", 17, "", ["bebida-fria"]),
  // Frappes
  p("frappes-frappe-mocha", "Frappe Mocha", "frappes", 17, "", ["bebida-fria"]),
  p("frappes-frappe-caramel", "Frappe Caramel", "frappes", 17, "", ["bebida-fria"]),
  p("frappes-frappe-algarrobina", "Frappe Algarrobina", "frappes", 17, "", ["bebida-fria"]),
  p("frappes-frappe-oreo", "Frappe Oreo", "frappes", 17, "", ["bebida-fria"]),
  p("frappes-frappe-vainilla", "Frappe Vainilla", "frappes", 17, "", ["bebida-fria"]),
  // Jugos
  p("jugos-limonada", "Limonada", "jugos", 9, "", []),
  p("jugos-chicha", "Chicha", "jugos", 9, "", []),
  p("jugos-maracuya", "Maracuyá", "jugos", 10, "", []),
  p("jugos-naranja", "Naranja", "jugos", 10, "", []),
  p("jugos-papaya", "Papaya", "jugos", 11, "", []),
  p("jugos-pina", "Piña", "jugos", 11, "", []),
  p("jugos-fresa", "Fresa", "jugos", 11, "", []),
  p("jugos-fresa-con-leche", "Fresa con leche", "jugos", 12, "", []),
  p("jugos-limon-con-frutos-rojos", "Limón con frutos rojos", "jugos", 13, "", []),
  p("jugos-tropical", "Tropical", "jugos", 13, "", []),
  p("jugos-surtido", "Surtido", "jugos", 13, "", []),
  p("jugos-especial", "Especial", "jugos", 13, "", []),
  p("jugos-platano-con-leche", "Plátano con leche", "jugos", 13, "", []),
  p("jugos-maracumango", "Maracumango", "jugos", 14, "", []),
  p("jugos-mango", "Mango", "jugos", 14, "", []),
  // Infusiones Típica
  p("infusiones-tipica-manzanilla", "Manzanilla", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-anis", "Anís", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-inka-muna-o-menta-muna", "Inka Muña o Menta Muña", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-te-verde", "Té verde", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-mate-de-coca", "Mate de coca", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-flor-de-jamaica", "Flor de jamaica", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-jazmin", "Jazmín", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-hierba-luisa", "Hierba luisa", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-frutos-rojos", "Frutos rojos", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-te", "Té", "infusiones-tipica", 6, "", []),
  p("infusiones-tipica-agua-con-gas", "Agua con gas", "infusiones-tipica", 2.5, "", []),
  p("infusiones-tipica-agua-sin-gas", "Agua sin gas", "infusiones-tipica", 2.5, "", []),
]
