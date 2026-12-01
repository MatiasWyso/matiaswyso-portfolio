import type { MediaItem, Project } from './types'
import { site } from './site'

/** Helper: placeholder until you drop the real file in public/media/<slug>/ and set `src`. */
const img = (placeholder: string, alt: string, src?: string): MediaItem => ({ kind: 'image', placeholder, alt, src })
const vid = (placeholder: string, alt: string, src?: string, poster?: string): MediaItem => ({
  kind: 'video',
  placeholder,
  alt,
  src,
  poster,
})

const designFact = { label: 'Diseño UX/UI', value: `${site.designerCredit.name} ↗`, href: site.designerCredit.url }

export const projects: Project[] = [
  {
    slug: 'marketplace-b2b',
    name: 'Marketplace B2B',
    title: 'Marketplace farmacéutico B2B',
    category: 'Marketplace',
    menuStack: 'React · Recoil',
    menuDescription: 'Catálogo multidistribuidor, comparación de ofertas, carrito, checkout y seguimiento de órdenes.',
    lead: 'Plataforma web donde droguerías independientes compran a varios distribuidores en un solo carrito. Trabajo en el frontend: catálogo, carrito, checkout y seguimiento de órdenes.',
    facts: [
      { label: 'Rol', value: 'Frontend & Mobile Developer' },
      { label: 'Empresa', value: 'Farmu · Colombia, remoto' },
      { label: 'Período', value: '2025 — hoy' },
      { label: 'Plataforma', value: 'Web responsive' },
      { label: 'Equipo', value: 'Producto, diseño y tech' },
      designFact,
    ],
    context:
      'Para reponer stock, una droguería tenía que entrar al sitio de cada proveedor, buscar producto por producto, comparar precios a mano y cumplir un pedido mínimo con cada uno. El marketplace reúne todas las ofertas en un solo catálogo y un solo carrito.',
    role: 'Desarrollo y mantenimiento del frontend con React y TypeScript: de los diseños de Figma a componentes en producción, integración con APIs REST y tests.',
    cover: img('Captura desktop · marketplace', 'Pantalla de inicio del marketplace B2B'),
    hero: img('Imagen principal · captura desktop del marketplace (2880 × 1660)', 'Marketplace B2B en desktop'),
    features: [
      {
        tag: 'Catálogo',
        title: 'Ofertas de varios distribuidores en una tarjeta',
        description:
          'Tarjeta de producto con el mejor precio, unidades disponibles y máximo por pedido. La búsqueda sugiere resultados desde el tercer carácter.',
        media: vid('Video loop · búsqueda y tarjeta de producto (5–10 s)', 'Búsqueda de productos y tarjeta con el mejor precio'),
      },
      {
        tag: 'Carrito',
        title: 'Avisos cuando cambia un precio',
        description:
          'Si el distribuidor con el mejor precio se queda sin stock, el carrito toma la siguiente oferta y avisa al usuario sin cortar la compra.',
        media: img('Captura · aviso de cambio de precio en el carrito', 'Aviso de cambio de precio en el carrito'),
      },
      {
        tag: 'Checkout',
        title: 'Checkout en un paso',
        description:
          'Fecha de entrega y método de pago preseleccionados según las preferencias del cliente, con aviso de crédito disponible.',
        media: vid('Video loop · checkout completo (5–10 s)', 'Checkout con fecha de entrega y método de pago'),
      },
      {
        tag: 'Seguimiento',
        title: 'Estado de cada orden',
        description: 'Detalle de la orden con su recorrido: en preparación, lista para enviar y en tránsito.',
        media: img('Captura · detalle y seguimiento de la orden', 'Detalle de una orden con su seguimiento'),
      },
    ],
    stack: [
      { key: 'core', value: 'React 18 · TypeScript · Vite' },
      { key: 'ui', value: 'Material UI · React Admin' },
      { key: 'estado', value: 'Recoil' },
      { key: 'forms', value: 'Yup · PapaParse' },
      { key: 'datos', value: 'REST · Firebase · Amplitude' },
      { key: 'testing', value: 'Vitest · Testing Library · MSW' },
    ],
    challenges: [
      { title: 'Precios que cambian', description: 'El carrito revalida las ofertas y avisa los cambios sin perder lo cargado.' },
      { title: 'Un catálogo, muchos distribuidores', description: 'Ofertas con precio, stock y mínimos distintos, unificadas para comparar.' },
      { title: 'Tests sin backend', description: 'APIs mockeadas con MSW para probar los flujos de compra de punta a punta.' },
    ],
    screens: {
      desktop: img('Desktop · 1440', 'Marketplace en desktop'),
      tablet: img('Tablet · 1024', 'Marketplace en tablet'),
      mobile: img('Móvil · 390', 'Marketplace en celular'),
    },
    metrics: [
      { value: '+24,7%', label: 'pedidos por autogestión' },
      { value: '+34,8%', label: 'usuarios que completan la compra' },
      { value: '+2.000', label: 'droguerías compran en la plataforma' },
      { value: '+32,4%', label: 'ticket promedio por carrito' },
    ],
    // Set to true only after Farmu confirms these numbers can be shared.
    showMetrics: false,
    metricsNote: 'Métricas del equipo de producto tras el relanzamiento.',
  },
  {
    slug: 'portal-proveedores',
    name: 'Portal de proveedores',
    title: 'Portal de proveedores',
    category: 'Proveedores',
    menuStack: 'React · TS',
    menuDescription: 'Inventario, cargas masivas, picking, rótulos, despacho y facturación.',
    lead: 'Portal web donde los distribuidores gestionan su operación en el marketplace: catálogo, precios, inventario y órdenes, desde la carga del producto hasta el despacho.',
    facts: [
      { label: 'Rol', value: 'Frontend & Mobile Developer' },
      { label: 'Empresa', value: 'Farmu · Colombia, remoto' },
      { label: 'Período', value: '2025 — hoy' },
      { label: 'Plataforma', value: 'Web · desktop y móvil' },
      { label: 'Equipo', value: 'Producto, diseño y tech' },
      designFact,
    ],
    context:
      'Los distribuidores manejaban productos, inventario y órdenes con procesos propios, planillas y llamadas. Eso generaba demoras, errores de precio o stock y poca trazabilidad de cada pedido.',
    role: 'Implementación y mantenimiento de los módulos de inventario, cargas masivas, picking, subórdenes, recepción, rótulos, despacho y facturación.',
    cover: img('Captura desktop · portal seller', 'Gestión de productos en el portal de proveedores'),
    hero: img('Imagen principal · gestión de productos (2880 × 1660)', 'Portal de proveedores en desktop'),
    features: [
      {
        tag: 'Catálogo',
        title: 'Productos, precios e inventario en un lugar',
        description: 'Tabla de productos con precio, inventario y publicación, y un editor con calculadora de precio base.',
        media: img('Captura · gestión de productos', 'Tabla de gestión de productos'),
      },
      {
        tag: 'Carga masiva',
        title: 'Actualizaciones por archivo',
        description: 'Stock, lotes, vencimientos y cajas por orden desde un archivo, con validación de errores antes de confirmar.',
        media: vid('Video loop · carga masiva (5–10 s)', 'Carga masiva de un archivo con validación'),
      },
      {
        tag: 'Picking',
        title: 'Preparar pedidos desde el celular',
        description: 'Lista de ítems por orden, confirmación por producto y lectura de códigos de barras con la cámara.',
        media: img('Captura móvil · picking', 'Picking de una orden en el celular'),
      },
      {
        tag: 'Despacho',
        title: 'Rótulos y documentos en PDF',
        description: 'Generación de rótulos por caja y documentos de despacho para agilizar la recepción en el centro de distribución.',
        media: img('Captura · rótulos y despacho', 'Rótulo de caja generado en PDF'),
      },
    ],
    stack: [
      { key: 'core', value: 'React 18 · TypeScript · Vite' },
      { key: 'ui', value: 'Material UI · React Admin' },
      { key: 'estado', value: 'Recoil' },
      { key: 'scanner', value: 'ZXing · QR / barcode' },
      { key: 'pdf', value: 'jsPDF · pdf-lib · html2canvas' },
      { key: 'mapas', value: 'Mapbox GL' },
    ],
    challenges: [
      { title: 'Errores antes de confirmar', description: 'Validar cada fila del archivo y mostrar qué corregir sin perder la carga.' },
      { title: 'Cámara como escáner', description: 'Lectura de códigos desde el navegador del celular para el picking.' },
      { title: 'Documentos desde el navegador', description: 'Rótulos y PDFs generados en el cliente, listos para imprimir.' },
    ],
    screens: {
      desktop: img('Desktop · 1440', 'Portal en desktop'),
      mobile: img('Móvil · 390', 'Picking en celular'),
    },
  },
  {
    slug: 'app-entregas',
    name: 'App de entregas',
    title: 'App de entregas (Android)',
    category: 'Logística',
    menuStack: 'React Native',
    menuDescription: 'Rutas con Mapbox, Google Maps/Waze y evidencia fotográfica.',
    lead: 'App Android para los repartidores de última milla: ruta del día, orden de entrega, navegación y evidencia de cada entrega, sincronizada con el portal de operaciones.',
    facts: [
      { label: 'Rol', value: 'Frontend & Mobile Developer' },
      { label: 'Empresa', value: 'Farmu · Colombia, remoto' },
      { label: 'Período', value: '2025 — hoy' },
      { label: 'Plataforma', value: 'Android · APK' },
      { label: 'Equipo', value: 'Producto, diseño y tech' },
      designFact,
    ],
    context:
      'A medida que crecía el marketplace, recepción, bodega y entregas llevaban su trabajo en planillas separadas. La app le da al repartidor la ruta y el estado de cada pedido, y al equipo de operaciones la trazabilidad hasta la droguería.',
    role: 'Desarrollo de la app con React Native y Expo: rutas con Mapbox, integración con Google Maps y Waze, cámara para evidencias y distribución de la APK.',
    cover: img('Captura móvil · app Android', 'Pantalla de ruta en la app de entregas'),
    hero: img('Imagen principal · app de entregas en celulares', 'App de entregas en Android'),
    features: [
      {
        tag: 'Rutas',
        title: 'La ruta del día en un mapa',
        description: 'Paradas ordenadas sobre un mapa de Mapbox, con la posibilidad de reordenar la ruta.',
        media: vid('Video loop · ruta en el mapa (5–10 s)', 'Ruta del día en el mapa'),
      },
      {
        tag: 'Navegación',
        title: 'Abrir la parada en Google Maps o Waze',
        description: 'Cada parada se abre en la app de navegación que prefiera el repartidor.',
        media: img('Captura · selección de navegación', 'Opciones para navegar a una parada'),
      },
      {
        tag: 'Evidencia',
        title: 'Foto de cada entrega',
        description: 'Captura con la cámara, compresión de la imagen y subida a S3 como evidencia, o reporte de entrega fallida.',
        media: img('Captura · evidencia fotográfica', 'Evidencia fotográfica de una entrega'),
      },
    ],
    stack: [
      { key: 'core', value: 'React Native · Expo 54 · TypeScript' },
      { key: 'mapas', value: '@rnmapbox/maps' },
      { key: 'camara', value: 'Vision Camera · Image Manipulator' },
      { key: 'auth', value: 'AWS Cognito' },
      { key: 'storage', value: 'AWS S3 · AsyncStorage' },
      { key: 'ui', value: 'React Native Paper · Reanimated' },
    ],
    challenges: [
      { title: 'Rutas que cambian', description: 'Reordenar paradas y recalcular la ruta sin perder el estado de las entregas.' },
      { title: 'Fotos livianas', description: 'Comprimir la evidencia antes de subirla para que funcione con mala señal.' },
      { title: 'Distribución sin tienda', description: 'Compilación y actualización de la APK para los repartidores.' },
    ],
    screens: {
      desktop: img('Portal de operaciones · desktop', 'Seguimiento de entregas en el portal'),
      mobile: img('Móvil · 390', 'App de entregas en celular'),
    },
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
