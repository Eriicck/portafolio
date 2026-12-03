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
  { id: 'web',        label: 'Web & Landing' },
  { id: 'ecommerce',  label: 'E-commerce' },
  { id: 'systems',    label: 'Sistemas & SaaS' },
  { id: 'automation', label: 'IA & Automatización' },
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
    id: 8, title: 'COT — Citas Médicas', cat: 'systems', status: 'SaaS',
    url: 'https://consultorios-c770d.web.app', img: '/proyectos/cot.jpg', panel: '/proyectos/cot-panel.jpg',
    desc: 'Citas en línea + panel interno para consultorio médico.',
    details: 'Web de citas en 3 pasos (profesional y seguro médico, día y horario, datos) con enlace para cancelar o cambiar la cita. Panel interno tipo CRM: agenda del día, calendario semana/mes, recordatorios por WhatsApp, ficha del paciente con historia clínica y descargas a Excel/PDF. App instalable (PWA) y modo oscuro.',
    stack: 'Astro + React + TypeScript + Firebase. Reglas de seguridad por rol con pruebas automáticas y publicación continua con GitHub Actions.',
  },
  {
    id: 21, title: 'Isa & Sofi HOME', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://isasofihome.netlify.app', img: '/proyectos/isa-sofi-home.jpg',
    desc: 'Tienda online de decoración para el hogar, con pago con tarjeta.',
    details: 'Catálogo de decoración por categorías (velas, textiles, cuadros, jarrones, espejos, iluminación), buscador, carrito y compra con Mercado Pago o pedido por WhatsApp. Panel de administración para productos, fotos, precios y pedidos, con carga de productos desde Excel. Envíos a todo el país.',
    stack: 'Next.js + TypeScript + Tailwind. Supabase (base de datos, login y fotos) y Mercado Pago. Compra probada de punta a punta con tests automáticos.',
  },
  {
    id: 17, title: 'Libersoft', cat: 'systems', status: 'SaaS',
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
    id: 19, title: 'El Reino del Bebé', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://reinodelbebeweb.netlify.app/', img: '/proyectos/reino-bebe.jpg',
    desc: 'Catálogo con precios y carrito para una tienda de artículos de bebé.',
    details: 'Catálogo por categorías (cochecitos, cunas, pañales, indumentaria) con una página por producto, cantidades y recomendados. El carrito arma el pedido completo y lo envía al comercio. Sin base de datos: rápido y económico de mantener.',
    stack: 'Astro. Productos y precios en un solo archivo, editable sin tocar el diseño.',
  },
  {
    id: 20, title: 'La Purita — Fábrica de Mozzarella', cat: 'web', status: 'Web',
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
    id: 1, title: 'GLAM Cosmetic', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://glamcosmetic.netlify.app', img: '/proyectos/glam.jpg',
    desc: 'Tienda online de maquillaje y skincare premium.',
    details: 'E-commerce completo con catálogo de productos, carrito que envía pedidos detallados a WhatsApp, panel admin con carga masiva por Excel, control de stock y precios en tiempo real.',
    stack: 'React + Tailwind + Firebase. Dashboard /admin con control total de productos, ofertas y stock.',
  },
  {
    id: 2, title: 'Mayorista Online', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://mayoristaweb.netlify.app', img: '/proyectos/mayorista.jpg', panel: '/proyectos/mayorista-panel.jpg',
    desc: 'Tienda mayorista por caja cerrada con pedidos por WhatsApp.',
    details: 'Cada producto se compra de tres formas: retiro en el local, envío por bulto o por pallet, con control de stock. Carrito y pedido en 4 pasos que llega por WhatsApp con el detalle y el total. Panel de administración con resumen de stock, productos, banners y carga desde Excel con vista previa y errores por fila. El panel de la demo se puede probar: los datos de acceso están en la pantalla de ingreso.',
    stack: 'Astro + React + TypeScript + Tailwind. Pruebas automáticas de precios, pedidos e importación.',
  },
  {
    id: 3, title: 'Street Cult', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://ropaaweb.netlify.app', img: '/proyectos/street-cult.jpg', panel: '/proyectos/street-cult-panel.jpg',
    desc: 'Tienda de indumentaria urbana con carrito a WhatsApp.',
    details: 'Tienda online de ropa con catálogo visual por categorías (Hombres, Mujer, Niños, Accesorios), carrito inteligente que envía el pedido completo por WhatsApp.',
    stack: 'React + Tailwind + Firebase. Integración directa a WhatsApp Business.',
  },
  {
    id: 5, title: 'Rotisería Al Paso', cat: 'web', status: 'Landing',
    url: 'https://rotiseriaweb.netlify.app', img: '/proyectos/rotiseria.jpg',
    desc: 'Menú digital y presencia online para rotisería.',
    details: 'Web completa con menú digital del día, ticker animado de novedades, sistema de pedidos por WhatsApp y diseño responsive mobile-first.',
    stack: 'React + Tailwind. Mobile-first design. Actualización de menú desde panel admin.',
  },
  {
    id: 6, title: 'TuHandyman Miami', cat: 'web', status: 'Landing',
    url: 'https://tuhandymanmiami.netlify.app', img: '/proyectos/handyman.jpg',
    desc: 'Servicios de handyman para el mercado USA.',
    details: 'Landing page de alto impacto para servicios de mantenimiento en Miami. Portafolio de proyectos con filtros por categoría, galería visual y formulario de cotización.',
    stack: 'React + Tailwind. Mercado USA — contacto integrado por email y WhatsApp.',
  },
  {
    id: 7, title: "L'Esthétique", cat: 'web', status: 'Landing',
    url: 'https://cejasweb.netlify.app', img: '/proyectos/lesthetique.jpg',
    desc: 'Web premium para salón de belleza y estética.',
    details: 'Sitio elegante para salón de uñas, pedicuría y diseño de miradas. Blog & tips, agenda de citas integrada y diseño premium.',
    stack: 'React + Tailwind. Ticker de tips animado, blog integrado y botón de reserva directo.',
  },
  {
    id: 9, title: 'Óptica — Gestión & Catálogo', cat: 'systems', status: 'Demo',
    url: 'https://opticademo.netlify.app', img: '/proyectos/optica.jpg',
    desc: 'Sistema completo para ópticas con panel admin.',
    details: 'Gestión para ópticas: catálogo de lentes por categoría (Sol, Receta, Moda, Deporte), filtros, stock y panel administrador.',
    stack: 'React + Tailwind + Firebase. Dashboard de administración incluido.',
  },
  {
    id: 12, title: 'GLAM Admin Panel', cat: 'systems', status: 'Admin',
    url: '', privado: true, img: '/proyectos/glam-admin.jpg',
    desc: 'Panel de administración para tienda de cosméticos.',
    details: 'Sistema de login con panel admin completo para gestión de productos, stock, pedidos y ofertas. Acceso seguro con Firebase Auth.',
    stack: 'React + Firebase Auth + Firestore. Carga masiva por Excel, control total de inventario.',
  },
  {
    id: 13, title: 'Comercial David — CRM', cat: 'systems', status: 'SaaS',
    url: '', privado: true, img: '/proyectos/comercial-david.jpg',
    desc: 'Sistema de gestión comercial con autenticación.',
    details: 'Plataforma CRM con login seguro, gestión de clientes, pedidos y reportes. Diseñada para equipos comerciales.',
    stack: 'React + Firebase Auth. Panel multiusuario con roles y permisos.',
  },
]

// Lo que se muestra en el sitio: sin los ocultos (salvo que ya tengan demo o video)
export const PROJECTS = TODOS.filter((p) => !p.oculto || p.url || p.video)
