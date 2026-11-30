// Recibe el formulario de contacto y te lo manda a TU WhatsApp con CallMeBot.
// Corre en los servidores de Netlify: la clave nunca llega al navegador del cliente.
//
// Variables a cargar en Netlify (Site configuration → Environment variables):
//   CALLMEBOT_PHONE   tu número con + y código de país (ej. +5491123456789)
//   CALLMEBOT_APIKEY  la clave que te mandó CallMeBot por WhatsApp

const LIMITS = { from_name: 100, from_email: 150, telefono: 30, message: 2000 }
const TEL_RE = /^\+\d{1,4} [\d ()-]{6,20}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

export default async (req) => {
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405)

  let data
  try { data = await req.json() } catch { return json({ ok: false, error: 'json' }, 400) }

  // Campo trampa: las personas no lo ven; los robots de spam lo completan
  if (data?.website) return json({ ok: true })

  const fields = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof data?.[key] === 'string' ? data[key].trim() : ''
    if (!value || value.length > max) return json({ ok: false, error: `campo ${key}` }, 400)
    fields[key] = value
  }
  if (!EMAIL_RE.test(fields.from_email)) return json({ ok: false, error: 'email' }, 400)
  if (!TEL_RE.test(fields.telefono)) return json({ ok: false, error: 'telefono' }, 400)

  // Opcional: proyecto o servicio desde el que llegó ("Quiero algo así")
  const proyecto = typeof data?.proyecto === 'string' ? data.proyecto.trim().slice(0, 120) : ''

  const phone = process.env.CALLMEBOT_PHONE
  const apikey = process.env.CALLMEBOT_APIKEY
  if (!phone || !apikey) return json({ ok: false, error: 'config' }, 500)

  const text = [
    '📩 *Nueva consulta desde el portafolio*',
    '',
    `👤 ${fields.from_name}`,
    `✉️ ${fields.from_email}`,
    `📱 ${fields.telefono}`,
    ...(proyecto ? [`📌 Consulta sobre: ${proyecto}`] : []),
    '',
    fields.message,
  ].join('\n')

  const url = 'https://api.callmebot.com/whatsapp.php'
    + `?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(apikey)}`

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) })
    const body = await res.text()
    // CallMeBot responde 200 también en algunos errores: se confirma por el texto
    if (!res.ok || !/queued|sent/i.test(body)) {
      console.error('CallMeBot rechazó el envío:', res.status, body.slice(0, 200))
      return json({ ok: false, error: 'callmebot' }, 502)
    }
    return json({ ok: true })
  } catch (err) {
    console.error('No se pudo contactar a CallMeBot:', err)
    return json({ ok: false, error: 'red' }, 502)
  }
}

export const config = { path: '/api/contact' }
