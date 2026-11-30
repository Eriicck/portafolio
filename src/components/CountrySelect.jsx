// Selector de país con bandera para el campo de celular.
// Reemplaza al <select> del navegador (que no puede mostrar imágenes) y se usa igual con teclado:
// flechas para moverse, Enter para elegir, Esc para cerrar, una letra para saltar al país.
// Arranca vacío: el cliente elige su país (no se adivina).
import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Globe } from 'lucide-react'
import Flag from './Flag.jsx'
import { PAISES } from '../data/paises.js'

export default function CountrySelect({ value, onChange, invalid = false, className = '' }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef(null)
  const listRef = useRef(null)
  const btnRef = useRef(null)
  const id = useId()
  const current = PAISES.find((p) => p.iso === value) ?? null

  // Cerrar al tocar afuera
  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Al abrir: foco en la lista y en el país elegido
  useEffect(() => {
    if (!open) return
    setActive(Math.max(0, PAISES.findIndex((p) => p.iso === value)))
    listRef.current?.focus()
  }, [open])

  // Mantener visible la opción activa
  useEffect(() => {
    if (open) listRef.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active, open])

  const choose = (i) => { onChange(PAISES[i].iso); setOpen(false); btnRef.current?.focus() }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(PAISES.length - 1, a + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0) }
    else if (e.key === 'End') { e.preventDefault(); setActive(PAISES.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active) }
    else if (e.key === 'Escape' || e.key === 'Tab') { setOpen(false); if (e.key === 'Escape') btnRef.current?.focus() }
    else if (/^\p{L}$/u.test(e.key)) {
      const k = e.key.toLowerCase()
      const norm = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
      const i = PAISES.findIndex((p, idx) => idx > active && norm(p.name).startsWith(k))
      const j = i >= 0 ? i : PAISES.findIndex((p) => norm(p.name).startsWith(k))
      if (j >= 0) setActive(j)
    }
  }

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <input type="hidden" name="pais" value={current?.iso ?? ''} />
      <button ref={btnRef} id="pais-btn" type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
        aria-label={current ? `País: ${current.name} (+${current.dial})` : 'Elegí tu país'}
        aria-invalid={invalid || undefined} aria-describedby={invalid ? 'pais-error' : undefined}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true) } }}
        className={`cf-field w-full flex items-center gap-2 pl-3.5 pr-2.5 text-left ${invalid ? 'cf-invalid' : ''}`}>
        {current ? (
          <>
            <Flag iso={current.iso} size="lg" />
            <span className="flex-1 min-w-0 tabular-nums">+{current.dial}</span>
          </>
        ) : (
          <>
            <Globe size={18} aria-hidden="true" className="shrink-0 text-zinc-400" />
            <span className="flex-1 min-w-0 text-zinc-400 dark:text-zinc-500">País</span>
          </>
        )}
        <ChevronDown size={16} aria-hidden="true" className={`shrink-0 text-zinc-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul ref={listRef} id={`${id}-list`} role="listbox" tabIndex={-1} aria-label="Elegí tu país"
          aria-activedescendant={`${id}-${active}`} onKeyDown={onKey}
          className="absolute z-30 left-0 top-full mt-2 w-64 max-h-64 overflow-y-auto overscroll-contain p-1.5 rounded-2xl border shadow-2xl outline-none
                     bg-white border-zinc-200 dark:bg-[#0e0e0f] dark:border-[#252525]">
          {PAISES.map((p, i) => (
            <li key={p.iso} id={`${id}-${i}`} data-i={i} role="option" aria-selected={p.iso === current?.iso}
              onMouseEnter={() => setActive(i)} onClick={() => choose(i)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm cursor-pointer
                ${i === active ? 'bg-zinc-100 dark:bg-white/5' : ''}
                ${p.iso === current?.iso ? 'text-green-700 font-semibold dark:text-green-400' : 'text-zinc-700 dark:text-zinc-300'}`}>
              <Flag iso={p.iso} />
              <span className="flex-1 truncate">{p.name}</span>
              <span className="tabular-nums text-zinc-400">+{p.dial}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
