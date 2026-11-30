// "Quiero algo así": lleva a la persona al formulario con el proyecto ya cargado.
// Las tarjetas y el formulario son islas de React separadas, así que se hablan con un evento del navegador.
// El valor también queda en window.__contactoRef por si el formulario todavía no terminó de cargar.

export const CONTACT_EVENT = 'contacto:ref'

export function irAlContacto(ref) {
  window.__contactoRef = ref
  window.dispatchEvent(new CustomEvent(CONTACT_EVENT, { detail: ref }))
  document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
