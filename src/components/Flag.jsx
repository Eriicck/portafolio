// Banderas simplificadas (franjas, estrellas y soles) dibujadas en SVG: sin imágenes ni librerías.
// Windows no muestra las banderas emoji, por eso se dibujan. Tamaño de diseño: 30×20.

const W = 30, H = 20

// Franjas horizontales (h) o verticales (v); `r` = proporciones de cada franja
function stripes(dir, colors, r = colors.map(() => 1)) {
  const total = r.reduce((a, b) => a + b, 0)
  let pos = 0
  return colors.map((c, i) => {
    const size = (r[i] / total) * (dir === 'h' ? H : W)
    const el = dir === 'h'
      ? <rect key={i} x="0" y={pos} width={W} height={size + 0.05} fill={c} />
      : <rect key={i} x={pos} y="0" width={size + 0.05} height={H} fill={c} />
    pos += size
    return el
  })
}

// Estrella de 5 puntas
function star(cx, cy, r, fill, key = 's') {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const rr = i % 2 ? r * 0.42 : r
    return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`
  }).join(' ')
  return <polygon key={key} points={pts} fill={fill} />
}

const alt = (n, a, b) => Array.from({ length: n }, (_, i) => (i % 2 ? b : a))

const FLAGS = {
  AR: () => [...stripes('h', ['#74ACDF', '#fff', '#74ACDF']), <circle key="c" cx="15" cy="10" r="2.2" fill="#F6B40E" />],
  UY: () => [...stripes('h', alt(9, '#fff', '#0038A8')), <rect key="q" width="11" height="11.1" fill="#fff" />, <circle key="c" cx="5.5" cy="5.5" r="2.6" fill="#FCD116" />],
  CL: () => [...stripes('h', ['#fff', '#D52B1E']), <rect key="q" width="10" height="10" fill="#0039A6" />, star(5, 5, 2.8, '#fff')],
  PY: () => [...stripes('h', ['#D52B1E', '#fff', '#0038A8']), <circle key="c" cx="15" cy="10" r="1.6" fill="none" stroke="#0038A8" strokeWidth="0.6" />],
  BO: () => stripes('h', ['#D52B1E', '#F9E300', '#007934']),
  PE: () => stripes('v', ['#D91023', '#fff', '#D91023']),
  CO: () => stripes('h', ['#FCD116', '#003893', '#CE1126'], [2, 1, 1]),
  VE: () => [...stripes('h', ['#FFCC00', '#00247D', '#CF142B']),
    ...Array.from({ length: 8 }, (_, i) => {
      const a = Math.PI + (Math.PI / 9) * (i + 1)
      return <circle key={`v${i}`} cx={15 + 4.6 * Math.cos(a)} cy={12 + 4.6 * Math.sin(a)} r="0.55" fill="#fff" />
    })],
  EC: () => [...stripes('h', ['#FFDD00', '#034EA2', '#ED1C24'], [2, 1, 1]), <circle key="c" cx="15" cy="10" r="2.2" fill="#7A5C2E" />],
  MX: () => [...stripes('v', ['#006847', '#fff', '#CE1126']), <circle key="c" cx="15" cy="10" r="2" fill="#8C5A2B" />],
  BR: () => [<rect key="b" width={W} height={H} fill="#009C3B" />, <polygon key="d" points="15,2.2 27.5,10 15,17.8 2.5,10" fill="#FFDF00" />, <circle key="c" cx="15" cy="10" r="4.2" fill="#002776" />],
  ES: () => stripes('h', ['#AA151B', '#F1BF00', '#AA151B'], [1, 2, 1]),
  US: () => [...stripes('h', alt(13, '#B22234', '#fff')), <rect key="q" width="12" height="10.77" fill="#3C3B6E" />],
  DE: () => stripes('h', ['#000', '#DD0000', '#FFCE00']),
  CA: () => [...stripes('v', ['#D52B1E', '#fff', '#D52B1E'], [1, 2, 1]), star(15, 10, 4, '#D52B1E')],
  CR: () => stripes('h', ['#002B7F', '#fff', '#CE1126', '#fff', '#002B7F'], [1, 1, 2, 1, 1]),
  CU: () => [...stripes('h', alt(5, '#002A8F', '#fff')), <polygon key="t" points="0,0 13,10 0,20" fill="#CF142B" />, star(4.6, 10, 2.6, '#fff')],
  SV: () => [...stripes('h', ['#0047AB', '#fff', '#0047AB']), <circle key="c" cx="15" cy="10" r="1.6" fill="none" stroke="#C9A227" strokeWidth="0.6" />],
  FR: () => stripes('v', ['#0055A4', '#fff', '#EF4135']),
  GT: () => [...stripes('v', ['#4997D0', '#fff', '#4997D0']), <circle key="c" cx="15" cy="10" r="1.8" fill="none" stroke="#6A9E3F" strokeWidth="0.7" />],
  HN: () => [...stripes('h', ['#0073CF', '#fff', '#0073CF']),
    ...[[15, 10], [11.5, 8.5], [11.5, 11.5], [18.5, 8.5], [18.5, 11.5]].map(([x, y], i) => star(x, y, 0.9, '#0073CF', `h${i}`))],
  IT: () => stripes('v', ['#009246', '#fff', '#CE2B37']),
  NI: () => [...stripes('h', ['#0067C6', '#fff', '#0067C6']), <polygon key="t" points="15,8.2 16.8,11.4 13.2,11.4" fill="none" stroke="#C9A227" strokeWidth="0.6" />],
  PA: () => [<rect key="a" width="15" height="10" fill="#fff" />, <rect key="b" x="15" width="15" height="10" fill="#DA121A" />,
    <rect key="c" y="10" width="15" height="10" fill="#072357" />, <rect key="d" x="15" y="10" width="15" height="10" fill="#fff" />,
    star(7.5, 5, 2.6, '#072357', 's1'), star(22.5, 15, 2.6, '#DA121A', 's2')],
  PT: () => [...stripes('v', ['#006600', '#FF0000'], [2, 3]), <circle key="c" cx="12" cy="10" r="3.2" fill="#FFE000" />],
  PR: () => [...stripes('h', alt(5, '#ED0000', '#fff')), <polygon key="t" points="0,0 14,10 0,20" fill="#0050F0" />, star(4.8, 10, 2.6, '#fff')],
  GB: () => [<rect key="b" width={W} height={H} fill="#012169" />,
    <path key="w" d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="4" />,
    <path key="r" d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.4" />,
    <path key="w2" d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="6" />,
    <path key="r2" d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.4" />],
  DO: () => [<rect key="a" width="15" height="10" fill="#002D62" />, <rect key="b" x="15" width="15" height="10" fill="#CE1126" />,
    <rect key="c" y="10" width="15" height="10" fill="#CE1126" />, <rect key="d" x="15" y="10" width="15" height="10" fill="#002D62" />,
    <path key="x" d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="3.6" />],
}

export default function Flag({ iso, size = 'sm', className = '' }) {
  const [w, h] = size === 'lg' ? [27, 18] : [21, 14]
  const draw = FLAGS[iso]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`shrink-0 rounded-[3px] ring-1 ring-black/10 dark:ring-white/10 ${className}`}
      width={w} height={h} aria-hidden="true" focusable="false">
      {draw ? draw() : <rect width={W} height={H} fill="#71717a" />}
    </svg>
  )
}
