const IMG_CATEGORIA = {
  Limpieza: 'https://images.unsplash.com/photo-1563453392215-934baa4f0b0c?w=900&q=85',
  Desinfeccion: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=85',
  Papeleria: 'https://images.unsplash.com/photo-1584438784894-089fc6fc35cc?w=900&q=85',
  Bolsas: 'https://images.unsplash.com/photo-1610557892479-1e61651a941c?w=900&q=85',
  Equipamiento: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=85',
  Higiene: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=85'
};

function imagenProducto(p) {
  return p.imagen || IMG_CATEGORIA[p.categoria] || IMG_CATEGORIA.Limpieza;
}

const HERO_SLIDES = [
  {
    imagen: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1920&q=90',
    etiqueta: 'Logística a todo el país',
    titulo: 'Tu depósito de limpieza,<br><em>a un clic</em>',
    texto: 'Más de 100 SKU de marcas líderes en Argentina. Pedidos mayoristas con entrega en 24–48 h.',
    cta: 'Explorar catálogo',
    acento: 'azul'
  },
  {
    imagen: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69bb?w=1920&q=90',
    etiqueta: 'Ofertas de la semana',
    titulo: 'Hasta <em>20% off</em> en limpieza',
    texto: 'Stock real, precios mayoristas y cupón LIMPIEZA20 en tu primera compra grande.',
    cta: 'Ver ofertas',
    acento: 'rojo'
  },
  {
    imagen: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&q=90',
    etiqueta: 'Confianza desde 2004',
    titulo: 'Comercios que <em>crecen con nosotros</em>',
    texto: 'Panaderías, hoteles, escuelas y más de 3.000 clientes activos en Argentina.',
    cta: 'Conocer TodoStock',
    acento: 'azul'
  }
];

const TESTIMONIOS = [
  {
    nombre: 'María González',
    rol: 'Panadería La Esquina · CABA',
    texto: 'Llevamos 8 años comprando lavandina y detergente. Siempre cumplen plazos y el precio mayorista se nota en el margen.',
    foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
    rating: 5
  },
  {
    nombre: 'Roberto Fernández',
    rol: 'Hotel Centro · Rosario',
    texto: 'El portal de pedidos nos ahorra llamadas. Pedimos un jueves y el viernes ya está todo en recepción.',
    foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    rating: 5
  },
  {
    nombre: 'Lucía Domínguez',
    rol: 'Colegio San Martín · Mendoza',
    texto: 'Factura A, cuenta corriente y asesor que entiende volumen institucional. Recomendados sin dudas.',
    foto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
    rating: 5
  },
  {
    nombre: 'Carlos Pérez',
    rol: 'Restaurante El Puerto · La Plata',
    texto: 'Comparador de productos y favoritos: armamos el pedido mensual en 15 minutos. Muy práctico.',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 4
  }
];

// Catálogo completo cargado desde productos-catalogo.js
const productos = typeof PRODUCTOS_CATALOGO !== 'undefined' ? PRODUCTOS_CATALOGO : [];

const PROMOCIONES = [
  {
    id: 'promo-1',
    titulo: 'Combo Limpieza Profesional',
    descripcion: 'Lavandina Ayudín 5L + Detergente Ala 3L + Lysoform 1.8L',
    precioCombo: 28900,
    precioOriginal: 36800,
    ahorro: 7900,
    badge: '32% OFF',
    imagen: 'https://images.unsplash.com/photo-1563453392215-934baa4f0b0c?w=900&q=80',
    productosIds: [2, 5, 46]
  },
  {
    id: 'promo-2',
    titulo: 'Pack Papel Institucional',
    descripcion: 'Bobina 300m + Toalla 2h + Intercalada 2500 hojas',
    precioCombo: 69900,
    precioOriginal: 85800,
    ahorro: 15900,
    badge: '18% OFF',
    imagen: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=900&q=80',
    productosIds: [63, 71, 70]
  },
  {
    id: 'promo-3',
    titulo: '2x1 en Elite H x12',
    descripcion: 'Llevá 2 packs de papel higiénico Elite y pagá 1',
    precioCombo: 16800,
    precioOriginal: 33600,
    ahorro: 16800,
    badge: '2x1',
    imagen: 'https://images.unsplash.com/photo-1584438784894-089fc6fc35cc?w=900&q=80',
    productosIds: [59]
  },
  {
    id: 'promo-4',
    titulo: 'Kit Desinfección Total',
    descripcion: 'Lysoform 3.75L + Alcohol gel 5L + Virucida 5L',
    precioCombo: 74900,
    precioOriginal: 93500,
    ahorro: 18600,
    badge: '20% OFF',
    imagen: 'https://images.unsplash.com/photo-1584308664894-d6ca7547574b?w=900&q=80',
    productosIds: [47, 54, 53]
  },
  {
    id: 'promo-5',
    titulo: 'Equipamiento Arranque',
    descripcion: 'Balde 12L + Mopa 60cm + Escoba + Recolector',
    precioCombo: 42900,
    precioOriginal: 52400,
    ahorro: 9500,
    badge: '15% OFF',
    imagen: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=80',
    productosIds: [91, 93, 88, 90]
  }
];

// ============ REVIEWS ============
const reviews = {
  1: [
    { autor: 'Maria G.', rating: 5, fecha: '2026-04-10', texto: 'Excelente producto, lo uso para mi panaderia. Concentrado y rinde mucho.' },
    { autor: 'Carlos P.', rating: 4, fecha: '2026-03-22', texto: 'Buen producto. El envio fue rapido.' }
  ],
  4: [
    { autor: 'Ana M.', rating: 5, fecha: '2026-05-01', texto: 'Aroma agradable y desinfecta muy bien. Lo recomiendo.' }
  ],
  7: [
    { autor: 'Roberto F.', rating: 5, fecha: '2026-04-28', texto: 'Buena calidad y precio mayorista insuperable.' },
    { autor: 'Lucia D.', rating: 5, fecha: '2026-04-15', texto: 'Lo compro siempre para mi local. Recomendado.' }
  ]
};

// ============ CUPONES (precios en pesos argentinos) ============
const cupones = {
  'BIENVENIDA10': { tipo: 'porcentaje', valor: 10, descripcion: '10% de descuento en tu primera compra', minimo: 0 },
  'LIMPIEZA20': { tipo: 'porcentaje', valor: 20, descripcion: '20% off en categoría Limpieza', minimo: 50000, categoria: 'Limpieza' },
  'PAPELERIA15': { tipo: 'porcentaje', valor: 15, descripcion: '15% off en Papelería', minimo: 40000, categoria: 'Papeleria' },
  'ENVIOGRATIS': { tipo: 'envio', valor: 0, descripcion: 'Envío gratis a todo el país', minimo: 150000 },
  'AHORRO25000': { tipo: 'fijo', valor: 25000, descripcion: '$25.000 de descuento', minimo: 200000 },
  'MAYORISTA12': { tipo: 'porcentaje', valor: 12, descripcion: '12% extra por compra mayorista', minimo: 350000 },
  'TRANSFER5': { tipo: 'porcentaje', valor: 5, descripcion: '5% adicional pagando por transferencia', minimo: 0 }
};

// ============ CONFIGURACION (ARS) ============
const CONFIG = {
  MONEDA: 'ARS',
  PRECIO_MAX_CATALOGO: 100000,
  PRECIO_FILTRO_STEP: 1000,
  COSTO_ENVIO_ESTANDAR: 8500,
  COSTO_ENVIO_EXPRESS: 14500,
  COSTO_ENVIO_RETIRO: 0,
  ENVIO_GRATIS_DESDE: 150000,
  DESCUENTO_TRANSFERENCIA: 0.05,
  MAX_COMPARADOR: 3
};

function obtenerPrecioMaxCatalogo() {
  if (!productos.length) return CONFIG.PRECIO_MAX_CATALOGO;
  return Math.ceil(Math.max(...productos.map(p => p.precio)) / CONFIG.PRECIO_FILTRO_STEP) * CONFIG.PRECIO_FILTRO_STEP;
}

function initFiltroPrecios() {
  const max = obtenerPrecioMaxCatalogo();
  CONFIG.PRECIO_MAX_CATALOGO = max;
  Store.set('rangoMax', max);
  const rMin = document.getElementById('rangoMin');
  const rMax = document.getElementById('rangoMax');
  if (rMin) { rMin.max = max; rMin.step = CONFIG.PRECIO_FILTRO_STEP; }
  if (rMax) { rMax.max = max; rMax.value = max; rMax.step = CONFIG.PRECIO_FILTRO_STEP; }
  if (typeof actualizarTextoRango === 'function') actualizarTextoRango();
}