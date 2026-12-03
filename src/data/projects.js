// Proyectos del catálogo. Para sumar uno nuevo, agrega un objeto a la lista.
// `cat` tiene que ser uno de los `id` de CATEGORIES.
// `img`: captura guardada en public/proyectos/ (ej. '/proyectos/glam.jpg'). Sin `img` se muestra un ícono.
// `url`: dirección pública → botón "Ver demo" (o "Ver sitio" si tiene `real: true`).
// `real: true`: proyecto de un cliente real, no una demo ("Ver sitio" / "Sistema privado").
// `panel`: captura del panel de administración → la tarjeta muestra pestañas "Sitio / Panel".
// `video`: video explicativo guardado en public/videos/ (ej. '/videos/jm-pos.mp4') → botón "Ver video".
// `privado: true`: sistema con usuario y contraseña. Sin video, muestra "Demo privada" (o "Sistema privado").
// "Quiero algo así" siempre aparece: lleva al formulario con el nombre del proyecto cargado.
// `oculto: true`: no se muestra (ej. en desarrollo). Reaparece solo cuando tenga `url` o `video`.

export const CATEGORIES = [
  { id: 'all',        label: 'Todos' },
  { id: 'web',        label: 'Páginas web' },
  { id: 'ecommerce',  label: 'Tiendas online' },
  { id: 'systems',    label: 'Sistemas de gestión' },
  { id: 'automation', label: 'Automatización' },
]

// El orden de la lista es el orden en que se muestran (los primeros, arriba).
const TODOS = [
  {
    id: 14, title: 'JM Distribuidora — Tienda Web', cat: 'ecommerce', status: 'Cliente real', real: true,
    url: 'https://distribuidora-jm.com', img: '/proyectos/jm-web.jpg',
    desc: 'Tienda mayorista conectada en vivo al sistema de gestión.',
    details: 'Catálogo mayorista de más de 500 productos con precios y stock tomados en vivo del sistema JM. Carrito con compra mínima y descuento online configurables, pedido por WhatsApp a la vendedora de cada local, PDF del pedido, favoritos, panel de administración y app instalable (PWA). Tarjetas para compartir cada producto por WhatsApp y sitemap generado en vivo.',
    stack: 'React + Vite + Tailwind. API propia del sistema JM y Edge Functions de Netlify para SEO y vistas previas.',
  },
  {
    id: 15, title: 'Sistema JM — Ventas y gestión', cat: 'systems', status: 'Sistema en uso', real: true,
    url: '', privado: true, video: '', img: '/proyectos/jm-pos-panel.jpg',
    desc: 'Sistema de ventas para una distribuidora con depósito y 4 locales.',
    details: 'En uso todos los días: ventas y caja con cierres, stock por sucursal con presentaciones (bulto/docena), transferencias entre locales, cuentas por cobrar, tesorería, proveedores y escáner de códigos con la cámara del celular. Los pedidos de la tienda web entran directo a la caja de cada local: se cobran con un clic, se imprimen en ticket o A4 y se comparten con un enlace con fotos. Permisos por rol.',
    stack: 'React + Vite + Tailwind. Backend Node/Express con PostgreSQL en servidor propio (VPS).',
  },
  {
    id: 8, title: 'COT — Citas Médicas', cat: 'systems', status: 'Sistema',
    url: 'https://consultorios-c770d.web.app', img: '/proyectos/cot.jpg', panel: '/proyectos/cot-panel.jpg',
    desc: 'Citas en línea + panel interno para consultorio médico.',
    details: 'Web de citas en 3 pasos (profesional y seguro médico, día y horario, datos) con enlace para cancelar o cambiar la cita. Panel interno tipo CRM: agenda del día, calendario semana/mes, recordatorios por WhatsApp, ficha del paciente con historia clínica y descargas a Excel/PDF. App instalable (PWA) y modo oscuro.',
    stack: 'Astro + React + TypeScript + Firebase. Reglas de seguridad por rol con pruebas automáticas y publicación continua con GitHub Actions.',
  },
  {
    id: 21, title: 'Isa & Sofi HOME', cat: 'ecommerce', status: 'Tienda online',
    url: 'https://isasofihome.netlify.app', img: '/proyectos/isa-sofi-home.jpg',
    desc: 'Tienda online de decoración para el hogar, con pago con tarjeta.',
    details: 'Catálogo de decoración por categorías (velas, textiles, cuadros, jarrones, espejos, iluminación), buscador, carrito y compra con Mercado Pago o pedido por WhatsApp. Panel de administración para productos, fotos, precios y pedidos, con carga de productos desde Excel. Envíos a todo el país.',
    stack: 'Next.js + TypeScript + Tailwind. Supabase (base de datos, login y fotos) y Mercado Pago. Compra probada de punta a punta con tests automáticos.',
  },
  {
    id: 17, title: 'Libersoft', cat: 'systems', status: 'Sistema',
    url: '', privado: true, video: '', img: '',
    desc: 'Sistema de gestión para comercios, listo para varias empresas.',
    details: 'Caja, ventas, stock multi-sucursal, depósito, transferencias, proveedores, clientes y cuentas por cobrar, gastos, presupuestos, notas de entrega, reparto, pedidos web, facturación electrónica y asistente con IA. Cada empresa tiene sus datos separados y su propia marca; funciona sin internet en la caja (PWA).',
    stack: 'React 19 + Vite + Tailwind 4. API Node/Express con PostgreSQL, un esquema por empresa.',
  },
  {
    id: 18, title: 'Importadora MM — Punto de venta', cat: 'systems', status: 'En desarrollo', oculto: true,
    url: '', privado: true, video: '', img: '',
    desc: 'POS para comercio mayorista: venta, stock, caja y proveedores.',
    details: 'Venta con escáner y cotización, efectivo, transferencia y venta a crédito con ticket; stock con carga inicial, conteos y ajustes; caja del día con apertura y cierre; compras y pagos a proveedores; usuarios con permisos. Respaldos automáticos verificados y preparado para sumar tienda web.',
    stack: 'React + Vite (pantallas) y Fastify (servidor) con PostgreSQL. Reglas del negocio con tests automáticos.',
  },
  {
    id: 19, title: 'El Reino del Bebé', cat: 'ecommerce', status: 'Tienda online',
    url: 'https://reinodelbebeweb.netlify.app/', img: '/proyectos/reino-bebe.jpg',
    desc: 'Catálogo con precios y carrito para una tienda de artículos de bebé.',
    details: 'Catálogo por categorías (cochecitos, cunas, pañales, indumentaria) con una página por producto, cantidades y recomendados. El carrito arma el pedido completo y lo envía al comercio. Sin base de datos: rápido y económico de mantener.',
    stack: 'Astro. Productos y precios en un solo archivo, editable sin tocar el diseño.',
  },
  {
    id: 20, title: 'La Purita — Fábrica de Mozzarella', cat: 'web', status: 'Página web',
    url: 'https://fabricalapurita.netlify.app', img: '/proyectos/la-purita.jpg',
    desc: 'Web para una fábrica de mozzarella que vende a comercios.',
    details: 'Todo empuja a hacer el pedido: productos y presentaciones, calidad, usos, zonas de reparto y preguntas frecuentes. Formulario que arma el pedido listo para enviar y botón de contacto siempre visible.',
    stack: 'Astro + JavaScript ligero. Pensada para cargar rápido en el celular.',
  },
  {
    id: 11, title: 'Agentes de respuesta automática', cat: 'automation', status: 'IA',
    url: '', video: '', img: '/proyectos/agentes-ia.webp',
    desc: 'Un asistente que responde a tus clientes las 24 horas, en tus redes.',
    details: 'Agentes con IA que contestan consultas, pasan precios y stock, toman pedidos y agendan citas en WhatsApp, Instagram, Facebook Messenger, Telegram, el chat de tu web o por email. Aprenden con la información de tu negocio y, cuando hace falta, le pasan la conversación a una persona.',
    stack: 'n8n + modelos de IA (OpenAI / Gemini) entrenados con los datos del negocio.',
  },
  {
    id: 10, title: 'Automatización de tareas', cat: 'automation', status: 'Automatización',
    url: '', video: '', img: '/proyectos/n8n.webp',
    desc: 'Tareas repetitivas que se hacen solas, sin errores.',
    details: 'Flujos que conectan tus herramientas: cada consulta queda registrada en una hoja de cálculo o CRM, se envían avisos y seguimientos automáticos, se pasan pedidos al sistema y llegan reportes diarios. Menos tiempo copiando datos y más tiempo vendiendo.',
    stack: 'n8n + webhooks. Se integra con hojas de cálculo, email, CRM y sistemas propios.',
  },
  {
    id: 1, title: 'GLAM Cosmetic', cat: 'ecommerce', status: 'Tienda online',
    url: 'https://glamcosmetic.netlify.app', img: '/proyectos/glam.jpg',
    desc: 'Tienda online de maquillaje y cuidado de la piel.',
    details: 'Catálogo de productos con carrito que envía el pedido completo por WhatsApp. Panel de administración para productos, ofertas, precios e inventario, con carga de productos desde Excel.',
    stack: 'React + Tailwind + Firebase. Panel de administración incluido.',
  },
  {
    id: 2, title: 'Mayorista Online', cat: 'ecommerce', status: 'Tienda online',
    url: 'https://mayoristaweb.netlify.app', img: '/proyectos/mayorista.jpg', panel: '/proyectos/mayorista-panel.jpg',
    desc: 'Tienda mayorista por caja cerrada con pedidos por WhatsApp.',
    details: 'Cada producto se compra de tres formas: retiro en el local, envío por bulto o por pallet, con control de stock. Carrito y pedido en 4 pasos que llega por WhatsApp con el detalle y el total. Panel de administración con resumen de stock, productos, banners y carga desde Excel con vista previa y errores por fila. El panel de la demo se puede probar: los datos de acceso están en la pantalla de ingreso.',
    stack: 'Astro + React + TypeScript + Tailwind. Pruebas automáticas de precios, pedidos e importación.',
  },
  {
    id: 3, title: 'Street Cult', cat: 'ecommerce', status: 'Tienda online',
    url: 'https://ropaaweb.netlify.app', img: '/proyectos/street-cult.jpg', panel: '/proyectos/street-cult-panel.jpg',
    desc: 'Tienda de indumentaria urbana con carrito a WhatsApp.',
    details: 'Tienda de ropa con catálogo por categorías (Hombres, Mujer, Niños, Accesorios) y carrito que envía el pedido completo por WhatsApp. Panel para cargar productos, ofertas, pedidos y la portada.',
    stack: 'React + Tailwind + Firebase. Pedidos conectados a WhatsApp.',
  },
  {
    id: 5, title: 'Rotisería Al Paso', cat: 'web', status: 'Página web',
    url: 'https://rotiseriaweb.netlify.app', img: '/proyectos/rotiseria.jpg',
    desc: 'Menú digital y pedidos por WhatsApp para una rotisería.',
    details: 'Página con el menú del día, novedades en movimiento y pedidos por WhatsApp. Pensada primero para el celular, desde donde piden los clientes. El menú se actualiza desde un panel.',
    stack: 'React + Tailwind. Menú editable desde un panel.',
  },
  {
    id: 6, title: 'TuHandyman Miami', cat: 'web', status: 'Página web',
    url: 'https://tuhandymanmiami.netlify.app', img: '/proyectos/handyman.jpg',
    desc: 'Página para servicios de arreglos y remodelaciones en Miami.',
    details: 'Muestra los servicios y trabajos realizados con filtros por tipo y galería de fotos, y tiene formulario para pedir presupuesto. Pensada para clientes de Estados Unidos.',
    stack: 'React + Tailwind. Contacto por email y WhatsApp.',
  },
  {
    id: 7, title: "L'Esthétique", cat: 'web', status: 'Página web',
    url: 'https://cejasweb.netlify.app', img: '/proyectos/lesthetique.jpg',
    desc: 'Página para un salón de uñas, pies y cejas.',
    details: 'Servicios con precios, consejos para clientas y botón para reservar una cita directo. Diseño elegante, a tono con el salón.',
    stack: 'React + Tailwind. Reserva directa y sección de consejos.',
  },
  {
    id: 9, title: 'Óptica — Gestión & Catálogo', cat: 'systems', status: 'Demo',
    url: 'https://opticademo.netlify.app', img: '/proyectos/optica.jpg',
    desc: 'Catálogo y gestión para ópticas.',
    details: 'Catálogo de anteojos por categoría (sol, receta, moda, deporte) con filtros, control de inventario y panel de administración.',
    stack: 'React + Tailwind + Firebase. Panel de administración incluido.',
  },
  {
    id: 12, title: 'GLAM Admin Panel', cat: 'systems', status: 'Panel',
    url: '', privado: true, img: '/proyectos/glam-admin.jpg',
    desc: 'El panel donde la tienda GLAM maneja su negocio.',
    details: 'Acceso con usuario y contraseña para administrar productos, inventario, pedidos y ofertas. Carga de productos desde Excel.',
    stack: 'React + Firebase (login y base de datos).',
  },
  {
    id: 13, title: 'Comercial David — CRM', cat: 'systems', status: 'Sistema',
    url: '', privado: true, img: '/proyectos/comercial-david.jpg',
    desc: 'Sistema para seguir clientes, pedidos y ventas.',
    details: 'Acceso con usuario y contraseña para que el equipo comercial gestione clientes, pedidos y reportes, cada uno con sus permisos.',
    stack: 'React + Firebase. Varios usuarios con permisos por rol.',
  },
]

// Lo que se muestra en el sitio: sin los ocultos (salvo que ya tengan demo o video)
export const PROJECTS = TODOS.filter((p) => !p.oculto || p.url || p.video)
