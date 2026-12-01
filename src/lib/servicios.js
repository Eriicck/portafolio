// Acceso a los servicios (colección src/content/servicios/). Siempre ordenados por `order`.
import { getCollection } from 'astro:content'

export async function getServicios() {
  const all = await getCollection('servicios')
  return all.sort((a, b) => a.data.order - b.data.order)
}

// Dirección de la página de un servicio: el nombre del archivo (ej. tienda-online.md → /servicios/tienda-online)
export const urlServicio = (s) => `/servicios/${s.id}`
