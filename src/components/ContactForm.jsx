import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CircleAlert, CircleCheck, Send, X } from 'lucide-react'
import { CONTACT_EVENT } from '../data/contacto.js'
import { PAISES } from '../data/paises.js'
import CountrySelect from './CountrySelect.jsx'

// Claves de EmailJS en .env (PUBLIC_ para que lleguen al navegador; son públicas por diseño)
const EJS_SERVICE  = import.meta.env.PUBLIC_EJS_SERVICE
const EJS_TEMPLATE = import.meta.env.PUBLIC_EJS_TEMPLATE
const EJS_KEY      = import.meta.env.PUBLIC_EJS_KEY

// Estilo de los campos: clase .cf-field en src/styles/global.css
const label = 'block text-sm font-medium mb-1.5 text-zinc-800 dark:text-white'
const Req = () => <span className="text-accent" aria-hidden="true"> *</span>

// El mensaje va a la función de Netlify (netlify/functions/contact.mjs), que lo reenvía en privado.
// El cliente solo ve "¡Mensaje enviado!": no sabe por dónde llega.
async function sendPrivate(payload) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const out = await res.json().catch(() => ({}))
  if (!res.ok || !out.ok) throw new Error(out.error || `HTTP ${res.status}`)
}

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
    setStatus('sending')
    try {
      await sendPrivate({ ...data, proyecto: ref, website })
      form.reset(); clearRef(); setPais('')
      setStatus('sent')
    } catch {
      // Respaldo: si el envío principal falla (o en local, donde la función no corre), llega por email
      try {
        const { default: emailjs } = await import('@emailjs/browser')
        const head = [`Celular: ${data.telefono}`, ref && `Consulta sobre: ${ref}`].filter(Boolean).join('\n')
        const message = `${head}\n\n${data.message}`
        await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, { ...data, message }, EJS_KEY)
        form.reset(); clearRef(); setPais('')
        setStatus('sent')
      } catch {
        setStatus('error')
      }
    }
    // El aviso aparece arriba del botón: lo traemos a la vista por si quedó tapado
    requestAnimationFrame(() => noticeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }

  return (
    <form onSubmit={send} className="cf-form">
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
        {paisError && <p id="pais-error" role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">Elegí tu país para saber el código de tu celular.</p>}
      </div>
      <div>
        <label htmlFor="message" className={label}>¿En qué te puedo ayudar?<Req /></label>
        <textarea id="message" name="message" rows={3} required
          placeholder={ref ? 'Contame un poco de tu negocio y lo que necesitás...' : 'Contame tu proyecto, idea o lo que necesitás...'}
          className="cf-field cf-area resize-none" />
      </div>

      {/* Aviso dentro de la página: los lectores de pantalla lo anuncian solos */}
      <div ref={noticeRef} aria-live="polite">
        {status === 'sent' && (
          <div role="status" className="flex gap-3 p-4 rounded-2xl border text-sm bg-green-50 border-green-200 text-green-800 dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-300">
            <CircleCheck size={20} className="shrink-0" aria-hidden="true" />
            <p><strong>¡Mensaje enviado!</strong> Te respondo a la brevedad.</p>
          </div>
        )}
        {status === 'error' && (
          <div role="alert" className="flex gap-3 p-4 rounded-2xl border text-sm bg-red-50 border-red-200 text-red-800 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-300">
            <CircleAlert size={20} className="shrink-0" aria-hidden="true" />
            <p><strong>No se pudo enviar.</strong> Revisá tu conexión y probá de nuevo en unos minutos.</p>
          </div>
        )}
      </div>

      <button type="submit" disabled={status === 'sending'} className="cf-submit group">
        <Send size={18} aria-hidden="true" className="-rotate-12" />
        {status === 'sending' ? 'Enviando...' : status === 'error' ? 'Reintentar' : 'Enviar mensaje'}
        <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  )
}
