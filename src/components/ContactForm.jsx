import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CircleAlert, Loader2, Send, X } from 'lucide-react'
import { CONTACT_EVENT } from '../data/contacto.js'
import { PAISES } from '../data/paises.js'
import CountrySelect from './CountrySelect.jsx'

// El formulario se envía con EmailJS y llega por email.
// A qué correos llega se configura en la plantilla de EmailJS (campo "To Email" y "Bcc"), no acá.
// Claves en .env (local) y en Netlify → Environment variables. Son públicas por diseño (PUBLIC_).
const EJS_SERVICE  = import.meta.env.PUBLIC_EJS_SERVICE
const EJS_TEMPLATE = import.meta.env.PUBLIC_EJS_TEMPLATE
const EJS_KEY      = import.meta.env.PUBLIC_EJS_KEY

// Estilo de los campos: clase .cf-field en src/styles/global.css
const label = 'block text-sm font-medium mb-1.5 text-zinc-800 dark:text-white'
const Req = () => <span className="text-accent" aria-hidden="true"> *</span>

// Proyecto o servicio que trae la persona: desde "Quiero algo así" (misma página) o desde ?interes= (otra página)
function initialRef() {
  if (typeof window === 'undefined') return ''
  return window.__contactoRef || new URLSearchParams(window.location.search).get('interes') || ''
}

export default function ContactForm() {
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  const [ref, setRef] = useState('')
  const [pais, setPais] = useState('')   // vacío: el cliente elige su país
  const [paisError, setPaisError] = useState(false)
  const noticeRef = useRef(null)
  const formRef = useRef(null)
  const sentTitleRef = useRef(null)
  const [sent, setSent] = useState(null)        // { nombre, email, alto } del último envío

  useEffect(() => {
    // Se lee después de cargar (no en el primer render) para que coincida con el HTML del servidor
    setRef(initialRef())
    const onRef = (e) => { setRef(e.detail || ''); setStatus('idle') }
    window.addEventListener(CONTACT_EVENT, onRef)
    return () => window.removeEventListener(CONTACT_EVENT, onRef)
  }, [])

  const clearRef = () => { setRef(''); window.__contactoRef = '' }

  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const { website, pais: iso, celular, ...rest } = Object.fromEntries(new FormData(form))
    const dial = PAISES.find((p) => p.iso === iso)?.dial
    if (!dial) { setPaisError(true); document.getElementById('pais-btn')?.focus(); return }
    const data = { ...rest, telefono: `+${dial} ${celular.trim()}` }
    const alto = formRef.current?.offsetHeight ?? 0   // la pantalla de "enviado" ocupa lo mismo: nada salta
    setStatus('sending')
    try {
      // Campo trampa completado = robot: se muestra "enviado" pero no se manda nada
      if (!website) {
        const { default: emailjs } = await import('@emailjs/browser')
        // El celular y el tema van al principio del mensaje, así se ven aunque la plantilla no los nombre
        const head = [`Celular: ${data.telefono}`, ref && `Consulta sobre: ${ref}`].filter(Boolean).join('\n')
        const message = `${head}\n\n${data.message}`
        await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, { ...data, proyecto: ref, message, reply_to: data.from_email }, EJS_KEY)
      }
      form.reset(); clearRef(); setPais('')
      setSent({ nombre: (data.from_name || '').trim().split(/\s+/)[0], email: data.from_email, alto })
      setStatus('sent')
      // Foco en el título de "enviado": los lectores de pantalla lo anuncian y el teclado sigue desde ahí
      requestAnimationFrame(() => sentTitleRef.current?.focus({ preventScroll: true }))
    } catch {
      setStatus('error')
      // El aviso de error aparece arriba del botón: lo traemos a la vista por si quedó tapado
      requestAnimationFrame(() => noticeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
    }
  }

  // Pantalla de "mensaje enviado": reemplaza al formulario con un tilde que se dibuja. Sobria, casi sin verde.
  if (status === 'sent' && sent) {
    return (
      <div className="cf-sent" role="status" style={{ minHeight: sent.alto || undefined }}>
        <svg className="cf-sent-icon" viewBox="0 0 72 72" aria-hidden="true">
          <circle className="cf-sent-ring" cx="36" cy="36" r="34" />
          <path className="cf-sent-check" d="M23 37.5l9 9 17-19" />
        </svg>
        <h3 ref={sentTitleRef} tabIndex={-1} className="font-display text-2xl font-bold mt-6 mb-2 outline-none text-black dark:text-white">
          ¡Mensaje enviado{sent.nombre ? `, ${sent.nombre}` : ''}!
        </h3>
        <p className="max-w-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Gracias por escribirme. Te respondo a la brevedad{sent.email ? <> en <span className="font-medium text-zinc-900 dark:text-zinc-200 break-all">{sent.email}</span></> : null}.
        </p>
        <button type="button" onClick={() => { setStatus('idle'); setSent(null) }}
          className="mt-8 px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors border-zinc-300 text-zinc-800 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500">
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={send} className="cf-form">
      {/* Campo trampa para robots de spam: invisible para las personas */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {ref && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-sm bg-green-50 border-green-200 text-green-900 dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-200">
          <p className="min-w-0">Consulta sobre: <strong>{ref}</strong></p>
          <button type="button" onClick={clearRef} aria-label="Quitar el tema de la consulta"
            className="shrink-0 p-1 rounded-md hover:bg-green-500/15"><X size={16} aria-hidden="true" /></button>
        </div>
      )}

      <div>
        <label htmlFor="from_name" className={label}>Tu nombre<Req /></label>
        <input id="from_name" name="from_name" type="text" placeholder="Juan Pérez" autoComplete="name" required className="cf-field" />
      </div>
      <div>
        <label htmlFor="from_email" className={label}>Tu email<Req /></label>
        <input id="from_email" name="from_email" type="email" placeholder="juan@ejemplo.com" autoComplete="email" required className="cf-field" />
      </div>
      <div>
        <label htmlFor="celular" className={label}>Tu celular<Req /></label>
        <div className="flex gap-2.5">
          <CountrySelect value={pais} onChange={(v) => { setPais(v); setPaisError(false) }} invalid={paisError} className="w-[7.25rem] shrink-0" />
          <input id="celular" name="celular" type="tel" inputMode="tel" autoComplete="tel-national" required
            placeholder="11 2345 6789" pattern="[0-9 \-]{6,20}"
            title="Tu número sin el código de país, solo números (mínimo 6)"
            className="cf-field flex-1 min-w-0" />
        </div>
        {paisError && <p id="pais-error" role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">Elige tu país para saber el código de tu celular.</p>}
      </div>
      <div>
        <label htmlFor="message" className={label}>¿En qué te puedo ayudar?<Req /></label>
        <textarea id="message" name="message" rows={3} required
          placeholder={ref ? 'Cuéntame un poco de tu negocio y lo que necesitas...' : 'Cuéntame tu proyecto, idea o lo que necesitas...'}
          className="cf-field cf-area resize-none" />
      </div>

      {/* Aviso dentro de la página: los lectores de pantalla lo anuncian solos */}
      <div ref={noticeRef} aria-live="polite">
        {status === 'error' && (
          <div role="alert" className="flex gap-3 p-4 rounded-2xl border text-sm bg-red-50 border-red-200 text-red-800 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-300">
            <CircleAlert size={20} className="shrink-0" aria-hidden="true" />
            <p><strong>No se pudo enviar.</strong> Revisa tu conexión e intenta de nuevo en unos minutos.</p>
          </div>
        )}
      </div>

      <button type="submit" disabled={status === 'sending'} className="cf-submit group">
        {status === 'sending'
          ? <Loader2 size={18} aria-hidden="true" className="animate-spin" />
          : <Send size={18} aria-hidden="true" className="-rotate-12" />}
        {status === 'sending' ? 'Enviando...' : status === 'error' ? 'Reintentar' : 'Enviar mensaje'}
        <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  )
}
