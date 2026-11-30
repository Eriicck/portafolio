// Proyectos del catálogo. Para sumar uno nuevo, agregá un objeto a la lista.
// `cat` tiene que ser uno de los `id` de CATEGORIES.
// `img`: captura guardada en public/proyectos/ (ej. '/proyectos/glam.jpg'). Sin `img` se muestra un ícono.
// `url`: demo pública → botón "Ver demo".
// `video`: video explicativo guardado en public/videos/ (ej. '/videos/jm-pos.mp4') → botón "Ver video".
// `privado: true`: sistema con usuario y contraseña. Sin video, muestra "Demo privada".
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
    id: 14, title: 'JM Distribuidora — Tienda Web', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://distribuidora-jm.com', img: '/proyectos/jm-web.jpg',
    desc: 'Tienda mayorista conectada en vivo al sistema de gestión.',
    details: 'Catálogo mayorista de más de 500 productos con precios y stock tomados en vivo del sistema JM. Carrito con compra mínima y descuento online configurables, pedido por WhatsApp a la vendedora de cada local, PDF del pedido, favoritos, panel de administración y app instalable (PWA). Tarjetas para compartir cada producto por WhatsApp y sitemap generado en vivo.',
    stack: 'React + Vite + Tailwind. API propia del sistema JM y Edge Functions de Netlify para SEO y vistas previas.',
    tags: ['Mayorista', 'WhatsApp', 'PWA', 'SEO'],
  },
  {
    id: 15, title: 'Sistema JM — Ventas y gestión', cat: 'systems', status: 'En producción',
    url: '', privado: true, video: '', img: '/proyectos/jm-pos.jpg',
    desc: 'Sistema de ventas para una distribuidora con depósito y 4 locales.',
    details: 'En uso todos los días: ventas y caja con cierres, stock por sucursal con presentaciones (bulto/docena), transferencias entre locales, cuentas corrientes, tesorería, proveedores y escáner de códigos con la cámara del celular. Los pedidos de la tienda web entran directo a la caja de cada local: se cobran con un clic, se imprimen en ticket o A4 y se comparten con un link con fotos. Permisos por rol.',
    stack: 'React + Vite + Tailwind. Backend Node/Express con PostgreSQL en servidor propio (VPS).',
    tags: ['POS', 'Stock', 'Multi-sucursal', 'Pedidos web'],
  },
  {
    id: 8, title: 'COT — Turnos Médicos', cat: 'systems', status: 'SaaS',
    url: 'https://consultorios-c770d.web.app', img: '/proyectos/cot.jpg',
    desc: 'Turnos online + panel interno para consultorio médico.',
    details: 'Web de turnos en 3 pasos (profesional y cobertura, día y horario, datos) con link para cancelar o cambiar el turno. Panel interno tipo CRM: agenda del día, calendario semana/mes, recordatorios por WhatsApp, ficha del paciente con historia clínica y descargas a Excel/PDF. App instalable (PWA) y modo oscuro.',
    stack: 'Astro + React + TypeScript + Firebase. Reglas de seguridad por rol con pruebas automáticas y publicación continua con GitHub Actions.',
    tags: ['Salud', 'Turnos', 'CRM', 'PWA'],
  },
  {
    id: 17, title: 'Libersoft', cat: 'systems', status: 'SaaS',
    url: '', privado: true, video: '', img: '',
    desc: 'Sistema de gestión para comercios, listo para varias empresas.',
    details: 'Caja, ventas, stock multi-sucursal, depósito, transferencias, proveedores, clientes y cuentas corrientes, gastos, presupuestos, remitos, reparto, pedidos web, facturación AFIP y asistente con IA. Cada empresa tiene sus datos separados y su propia marca; funciona sin internet en la caja (PWA).',
    stack: 'React 19 + Vite + Tailwind 4. API Node/Express con PostgreSQL, un esquema por empresa.',
    tags: ['SaaS', 'Multi-empresa', 'AFIP', 'PWA'],
  },
  {
    id: 18, title: 'Importadora MM — Punto de venta', cat: 'systems', status: 'En desarrollo', oculto: true,
    url: '', privado: true, video: '', img: '',
    desc: 'POS para comercio mayorista: venta, stock, caja y proveedores.',
    details: 'Venta con escáner y cotización, efectivo, transferencia y cuenta corriente con ticket; stock con carga inicial, conteos y ajustes; caja del día con apertura y cierre; compras y pagos a proveedores; usuarios con permisos. Respaldos automáticos verificados y preparado para sumar tienda web.',
    stack: 'React + Vite (pantallas) y Fastify (servidor) con PostgreSQL. Reglas del negocio con tests automáticos.',
    tags: ['POS', 'Mayorista', 'Caja', 'Stock'],
  },
  {
    id: 19, title: 'El Reino del Bebé', cat: 'ecommerce', status: 'E-commerce',
    url: '', img: '/proyectos/reino-bebe.jpg',
    desc: 'Catálogo con precios y carrito para una tienda de artículos de bebé.',
    details: 'Catálogo por categorías (cochecitos, cunas, pañales, indumentaria) con una página por producto, cantidades y recomendados. El carrito arma el pedido completo y lo envía al comercio. Sin base de datos: rápido y económico de mantener.',
    stack: 'Astro. Productos y precios en un solo archivo, editable sin tocar el diseño.',
    tags: ['Catálogo', 'Carrito', 'Mobile', 'Astro'],
  },
  {
    id: 20, title: 'La Purita — Fábrica de Muzzarella', cat: 'web', status: 'Web',
    url: '', img: '/proyectos/la-purita.jpg',
    desc: 'Web para una fábrica de muzzarella de Luján que vende a comercios.',
    details: 'Todo empuja a hacer el pedido: productos y presentaciones, calidad, usos, zonas de reparto y preguntas frecuentes. Formulario que arma el pedido listo para enviar y botón de contacto siempre visible.',
    stack: 'Astro + JavaScript liviano. Pensada para cargar rápido en el celular.',
    tags: ['Alimentos', 'Mayorista', 'Pedidos', 'Astro'],
  },
  {
    id: 11, title: 'Agentes de respuesta automática', cat: 'automation', status: 'IA',
    url: '', video: '', img: '/proyectos/agentes-ia.webp',
    desc: 'Un asistente que responde a tus clientes las 24 horas, en tus redes.',
    details: 'Agentes con IA que contestan consultas, pasan precios y stock, toman pedidos y agendan turnos en WhatsApp, Instagram, Facebook Messenger, Telegram, el chat de tu web o por email. Aprenden con la información de tu negocio y, cuando hace falta, le pasan la conversación a una persona.',
    stack: 'n8n + modelos de IA (OpenAI / Gemini) entrenados con los datos del negocio.',
    tags: ['WhatsApp', 'Instagram', 'Messenger', 'Web chat'],
  },
  {
    id: 10, title: 'Automatización de tareas', cat: 'automation', status: 'Automatización',
    url: '', video: '', img: '/proyectos/n8n.webp',
    desc: 'Tareas repetitivas que se hacen solas, sin errores.',
    details: 'Flujos que conectan tus herramientas: cada consulta queda registrada en una planilla o CRM, se envían avisos y seguimientos automáticos, se pasan pedidos al sistema y llegan reportes diarios. Menos tiempo copiando datos y más tiempo vendiendo.',
    stack: 'n8n + webhooks. Se integra con planillas, email, CRM y sistemas propios.',
    tags: ['n8n', 'CRM', 'Avisos', 'Reportes'],
  },
  {
    id: 1, title: 'GLAM Cosmetic', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://glamcosmetic.netlify.app', img: '/proyectos/glam.jpg',
    desc: 'Tienda online de maquillaje y skincare premium.',
    details: 'E-commerce completo con catálogo de productos, carrito que envía pedidos detallados a WhatsApp, panel admin con carga masiva por Excel, control de stock y precios en tiempo real.',
    stack: 'React + Tailwind + Firebase. Dashboard /admin con control total de productos, ofertas y stock.',
    tags: ['E-commerce', 'WhatsApp', 'Admin', 'Excel'],
  },
  {
    id: 2, title: 'Mayorista Online', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://mayoristaweb.netlify.app', img: '/proyectos/mayorista.jpg',
    desc: 'Plataforma mayorista con catálogo y gestión de stock.',
    details: 'Sistema de ventas mayoristas con catálogo completo, carrito con envío a WhatsApp, panel de administración con carga masiva por Excel.',
    stack: 'React + Firebase. Admin dashboard con Excel bulk import y control multiusuario.',
    tags: ['Mayorista', 'WhatsApp', 'Dashboard', 'Excel'],
  },
  {
    id: 3, title: 'Street Cult', cat: 'ecommerce', status: 'E-commerce',
    url: 'https://ropaaweb.netlify.app', img: '/proyectos/street-cult.jpg',
    desc: 'Tienda de indumentaria urbana con carrito a WhatsApp.',
    details: 'Tienda online de ropa con catálogo visual por categorías (Hombres, Mujer, Niños, Accesorios), carrito inteligente que envía el pedido completo por WhatsApp.',
    stack: 'React + Tailwind + Firebase. Integración directa a WhatsApp Business.',
    tags: ['Indumentaria', 'WhatsApp', 'Carrito', 'Admin'],
  },
  {
    id: 5, title: 'Rotisería Al Paso', cat: 'web', status: 'Landing',
    url: 'https://rotiseriaweb.netlify.app', img: '/proyectos/rotiseria.jpg',
    desc: 'Menú digital y presencia online para rotisería.',
    details: 'Web completa con menú digital del día, ticker animado de novedades, sistema de pedidos por WhatsApp y diseño responsive mobile-first.',
    stack: 'React + Tailwind. Mobile-first design. Actualización de menú desde panel admin.',
    tags: ['Gastronomía', 'Menú Digital', 'Mobile'],
  },
  {
    id: 6, title: 'TuHandyman Miami', cat: 'web', status: 'Landing',
    url: 'https://tuhandymanmiami.netlify.app', img: '/proyectos/handyman.jpg',
    desc: 'Servicios de handyman para el mercado USA.',
    details: 'Landing page de alto impacto para servicios de mantenimiento en Miami. Portafolio de proyectos con filtros por categoría, galería visual y formulario de cotización.',
    stack: 'React + Tailwind. Mercado USA — contacto integrado por email y WhatsApp.',
    tags: ['USA', 'Landing', 'Servicios'],
  },
  {
    id: 7, title: "L'Esthétique", cat: 'web', status: 'Landing',
    url: 'https://cejasweb.netlify.app', img: '/proyectos/lesthetique.jpg',
    desc: 'Web premium para salón de belleza y estética.',
    details: 'Sitio elegante para salón de uñas, pedicuría y diseño de miradas. Blog & tips, agenda de turnos integrada y diseño premium.',
    stack: 'React + Tailwind. Ticker de tips animado, blog integrado y botón de reserva directo.',
    tags: ['Belleza', 'Landing', 'Turnos', 'Blog'],
  },
  {
    id: 9, title: 'Óptica — Gestión & Catálogo', cat: 'systems', status: 'Demo',
    url: 'https://opticademo.netlify.app', img: '/proyectos/optica.jpg',
    desc: 'Sistema completo para ópticas con panel admin.',
    details: 'Gestión para ópticas: catálogo de lentes por categoría (Sol, Receta, Moda, Deporte), filtros, stock y panel administrador.',
    stack: 'React + Tailwind + Firebase. Dashboard de administración incluido.',
    tags: ['Óptica', 'Gestión', 'Admin', 'Stock'],
  },
  {
    id: 12, title: 'GLAM Admin Panel', cat: 'systems', status: 'Admin',
    url: '', privado: true, img: '/proyectos/glam-admin.jpg',
    desc: 'Panel de administración para tienda de cosméticos.',
    details: 'Sistema de login con panel admin completo para gestión de productos, stock, pedidos y ofertas. Acceso seguro con Firebase Auth.',
    stack: 'React + Firebase Auth + Firestore. Carga masiva por Excel, control total de inventario.',
    tags: ['Admin', 'Firebase', 'Auth', 'E-commerce'],
  },
  {
    id: 13, title: 'Comercial David — CRM', cat: 'systems', status: 'SaaS',
    url: '', privado: true, img: '/proyectos/comercial-david.jpg',
    desc: 'Sistema de gestión comercial con autenticación.',
    details: 'Plataforma CRM con login seguro, gestión de clientes, pedidos y reportes. Diseñada para equipos comerciales.',
    stack: 'React + Firebase Auth. Panel multiusuario con roles y permisos.',
    tags: ['CRM', 'Auth', 'SaaS', 'Gestión'],
  },
]

// Lo que se muestra en el sitio: sin los ocultos (salvo que ya tengan demo o video)
export const PROJECTS = TODOS.filter((p) => !p.oculto || p.url || p.video)
