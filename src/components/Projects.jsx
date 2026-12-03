import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bot, ExternalLink, LayoutDashboard, Lock, PanelsTopLeft, Play, ShoppingCart, X } from 'lucide-react'
import { CATEGORIES, PROJECTS } from '../data/projects.js'
import { irAlContacto } from '../data/contacto.js'

const CAT_ICON = { web: PanelsTopLeft, ecommerce: ShoppingCart, systems: LayoutDashboard, automation: Bot }

// Cuántas tarjetas se muestran de entrada y cuántas suma cada "Ver más"
const STEP = 6

// Igual que [data-reveal] del resto del sitio, pero para elementos que React crea al filtrar
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.08, rootMargin: '0px 0px 10% 0px' })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} data-reveal className={`${visible ? 'is-visible' : ''} ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </div>
  )
}

// Video explicativo en una ventana sobre la página (se cierra con Esc, la X o tocando afuera)
function VideoModal({ p, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    d?.showModal()
    return () => d?.close()
  }, [])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }}
      aria-label={`Video de ${p.title}`}
      className="m-auto w-[min(56rem,calc(100%-2rem))] p-0 rounded-2xl overflow-hidden bg-black backdrop:bg-black/80">
      <div className="flex items-center justify-between px-4 py-2 text-sm text-white">
        <span className="font-semibold truncate">{p.title}</span>
        <button type="button" onClick={onClose} aria-label="Cerrar video" className="p-1.5 rounded-lg hover:bg-white/10"><X size={18} /></button>
      </div>
      <video src={p.video} controls autoPlay playsInline className="w-full max-h-[75vh] bg-black" />
    </dialog>
  )
}

const btn = 'flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-2.5 whitespace-nowrap rounded-xl text-sm font-semibold border transition-colors'
// Botones suaves: fondo apenas visible y borde fino, para que no compitan con la foto y el título
const btnVer = 'bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200 dark:bg-white/[0.06] dark:border-white/10 dark:text-zinc-100 dark:hover:bg-white/[0.12]'
const btnQuiero = 'border-green-600/30 text-green-700 hover:bg-green-500/10 dark:border-green-500/25 dark:text-green-400 dark:hover:bg-green-500/10'
const btnPrivado = 'cursor-default border-transparent bg-zinc-100 text-zinc-500 dark:bg-white/[0.04] dark:text-zinc-500'

// Pestañas "Sitio / Panel": muestran la web pública o lo que ve el dueño en su panel de administración
function Vistas({ vista, setVista, className = '' }) {
  const tab = (id, label) => (
    <button type="button" onClick={(e) => { e.stopPropagation(); setVista(id) }} aria-pressed={vista === id}
      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${vista === id
        ? 'bg-white/20 text-white'
        : 'text-zinc-400 hover:text-white'}`}>
      {label}
    </button>
  )
  return (
    <div role="group" aria-label="Elegir vista" className={`gap-0.5 p-0.5 rounded-lg backdrop-blur-sm bg-zinc-950/70 ${className}`}>
      {tab('sitio', 'Sitio')}{tab('panel', 'Panel')}
    </div>
  )
}

function Card({ p, onVideo }) {
  const Icon = CAT_ICON[p.cat] ?? Bot
  const [vista, setVista] = useState('sitio')
  const enPanel = p.panel && vista === 'panel'
  const imgSrc = enPanel ? p.panel : p.img
  const imgAlt = enPanel ? `Panel de administración de ${p.title}` : `Captura de ${p.title}`
  return (
    <article className="h-full flex flex-col rounded-2xl border overflow-hidden bg-white border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
      {/* Celu: foto chica al costado (formato lista). Desde tablet: captura grande arriba. */}
      <div className="flex gap-4 p-4 sm:block sm:p-0">
        <div className="relative w-28 shrink-0 aspect-[4/3] rounded-lg sm:w-full sm:aspect-[16/9] sm:rounded-none overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          {p.img ? (
            <img key={imgSrc} src={imgSrc} alt={imgAlt} width={800} height={450} loading="lazy" decoding="async"
              className="w-full h-full object-cover object-top animate-[fadeImg_250ms_ease-out]" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900" aria-hidden="true">
              <Icon className="w-8 h-8 sm:w-14 sm:h-14 text-green-600 dark:text-green-500" strokeWidth={1.2} />
            </div>
          )}
          <span className="hidden sm:inline absolute top-3 left-3 text-xs font-semibold px-2 py-0.5 rounded-md backdrop-blur-sm bg-white/85 text-zinc-700 dark:bg-zinc-950/80 dark:text-zinc-200">{p.status}</span>
          {p.panel && <Vistas vista={vista} setVista={setVista} className="hidden sm:inline-flex absolute bottom-3 left-3" />}
        </div>
        <div className="min-w-0 sm:px-5 sm:pt-5">
          <h3 className="font-display text-base sm:text-lg font-semibold leading-snug mb-1 text-black dark:text-white">{p.title}</h3>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.desc}</p>
          {/* En el celular la foto es chica: las pestañas van debajo del texto */}
          {p.panel && <Vistas vista={vista} setVista={setVista} className="inline-flex sm:hidden mt-2" />}
        </div>
      </div>

      <div className="flex-1 flex flex-col px-4 pb-4 sm:px-5 sm:pb-5">
        <details className="group mb-3 sm:mt-2 sm:mb-4 text-sm">
          <summary className="cursor-pointer w-fit text-zinc-500 hover:text-accent dark:text-zinc-400 marker:text-zinc-400">Qué incluye</summary>
          <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">{p.details}</p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">{p.stack}</p>
        </details>

        <div className="mt-auto flex gap-2">
          {p.url ? (
            <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.real ? 'Ver sitio' : 'Ver demo'} de ${p.title}`}
              className={`${btn} ${btnVer}`}>
              {p.real ? 'Ver sitio' : 'Ver demo'} <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : p.video ? (
            <button type="button" onClick={() => onVideo(p)} aria-label={`Ver video de ${p.title}`}
              className={`${btn} ${btnVer}`}>
              <Play size={14} aria-hidden="true" /> Ver video
            </button>
          ) : p.privado ? (
            <span className={`${btn} ${btnPrivado}`} title="Sistema con usuario y contraseña">
              <Lock size={14} aria-hidden="true" /> {p.real ? 'Sistema privado' : 'Demo privada'}
            </span>
          ) : null}
          <button type="button" onClick={() => irAlContacto(p.title)} aria-label={`Consultar por un proyecto como ${p.title}`}
            className={`${btn} ${btnQuiero}`}>
            Quiero algo así <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

const pill = (active) => active
  ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
  : 'border-zinc-300 text-zinc-600 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500'

// Sin props: la sección "Proyectos" de la portada, con filtros.
// Con `cat`: solo los proyectos de esa categoría, sin filtros (se usa como "Ejemplos reales" en cada servicio).
export default function Projects({ cat = null, title = 'Proyectos', subtitle = 'Trabajos reales y demos que puedes probar ahora.' }) {
  const [filter, setFilter] = useState(cat ?? 'all')
  const [video, setVideo] = useState(null)
  const [shown, setShown] = useState(STEP)

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter)
  const visible = filtered.slice(0, shown)
  const left = filtered.length - visible.length

  const choose = (id) => { setFilter(id); setShown(STEP) }

  return (
    <>
      <Reveal className="mb-8 md:mb-10 flex flex-col gap-5">
        <div>
          <h2 className="font-display text-section font-bold mb-2 text-black dark:text-white">{title}</h2>
          <p className="text-lead text-zinc-600 dark:text-zinc-400">{subtitle}</p>
        </div>
        {/* En el celular los filtros se acomodan en varias líneas: nada se desliza de costado */}
        {!cat && <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => choose(c.id)} aria-pressed={filter === c.id}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${pill(filter === c.id)}`}>
              {c.label}
            </button>
          ))}
        </div>}
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {visible.map((p, i) => (
          <Reveal key={`${filter}-${p.id}`} delay={(i % STEP) * 50}>
            <Card p={p} onVideo={setVideo} />
          </Reveal>
        ))}
      </div>

      {left > 0 && (
        <div className="flex justify-center mt-8 md:mt-10">
          <button onClick={() => setShown((n) => n + STEP)}
            className={`px-6 py-3 rounded-xl text-sm font-semibold border transition-colors ${pill(false)}`}>
            Ver más proyectos ({left})
          </button>
        </div>
      )}

      {video && <VideoModal p={video} onClose={() => setVideo(null)} />}
    </>
  )
}
