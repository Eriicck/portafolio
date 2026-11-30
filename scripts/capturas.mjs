// Actualiza las miniaturas de los proyectos sacando una captura de cada demo pública.
//
//   npm run capturas                 → todas las que tienen `url` (pisa las imágenes de public/proyectos/)
//   npm run capturas -- glam cot     → solo esas (busca por nombre de archivo o por título)
//   npm run capturas -- --prueba     → las guarda en capturas-prueba/ para mirarlas antes (no pisa nada)
//
// Cómo funciona: abre cada demo en un Chrome invisible a 1280×752, espera a que cargue,
// saca la captura y la achica a 800×470 (la misma medida de las tarjetas) con sharp.
// Los proyectos sin demo pública (sistemas con login) no se tocan.
// Si Chrome está en otro lugar: $env:CHROME_PATH = "C:\ruta\chrome.exe"; npm run capturas
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp' // viene con Astro (lo usa para optimizar imágenes)
import { PROJECTS } from '../src/data/projects.js'

const run = promisify(execFile)
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const VIEW = { w: 1280, h: 752 }   // tamaño de la ventana donde se abre la demo
const OUT = { w: 800, h: 470 }     // tamaño final de la miniatura

const args = process.argv.slice(2)
const prueba = args.includes('--prueba')
const filtros = args.filter((a) => !a.startsWith('--')).map((a) => a.toLowerCase())

const CHROMES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const chrome = CHROMES.find((p) => existsSync(p))
if (!chrome) {
  console.error('✗ No encontré Chrome ni Edge. Indicá la ruta con CHROME_PATH.')
  process.exit(1)
}

const lista = PROJECTS.filter((p) => p.url && p.img).filter((p) =>
  !filtros.length || filtros.some((f) => p.img.toLowerCase().includes(f) || p.title.toLowerCase().includes(f)))

if (!lista.length) {
  console.log('No hay proyectos con demo pública que coincidan.')
  process.exit(0)
}

const destinoDir = prueba ? join(ROOT, 'capturas-prueba') : join(ROOT, 'public')
if (prueba) mkdirSync(join(destinoDir, 'proyectos'), { recursive: true })
const tmp = mkdtempSync(join(tmpdir(), 'capturas-'))

console.log(`Capturando ${lista.length} proyecto(s)${prueba ? ' en modo prueba (capturas-prueba/)' : ''}…\n`)
let ok = 0
for (const p of lista) {
  const png = join(tmp, `${basename(p.img)}.png`)
  const destino = join(destinoDir, p.img)
  try {
    await run(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--mute-audio',
      `--window-size=${VIEW.w},${VIEW.h}`, '--virtual-time-budget=8000',
      `--user-data-dir=${join(tmp, 'perfil')}`, `--screenshot=${png}`, p.url,
    ], { timeout: 60_000 })
    await sharp(png).resize(OUT.w, OUT.h, { fit: 'cover', position: 'top' })
      .toFormat(destino.endsWith('.webp') ? 'webp' : 'jpeg', { quality: 80, mozjpeg: true })
      .toFile(destino)
    console.log(`✓ ${p.title.padEnd(36)} → ${p.img}`)
    ok++
  } catch (e) {
    console.log(`✗ ${p.title.padEnd(36)} no se pudo capturar (${e.message.split('\n')[0]})`)
  }
}
rmSync(tmp, { recursive: true, force: true })

console.log(`\nListo: ${ok} de ${lista.length}.`)
if (prueba) console.log('Mirá las imágenes en capturas-prueba/proyectos/. Si te gustan, corré: npm run capturas')
else if (ok) console.log('Revisalas en el sitio (npm run dev) y después hacé commit para publicarlas.')
