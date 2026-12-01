// Colecciones de contenido de Astro.
// Servicios: un archivo .md por servicio en src/content/servicios/. El nombre del archivo es la dirección:
//   tienda-online.md → /servicios/tienda-online
// Para sumar un servicio: copia un archivo, cambia los textos y el `order`. Astro revisa que no falte nada
// (si falta un campo o está mal escrito, `npm run build` avisa y no publica una página rota).
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const servicios = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/servicios' }),
  schema: z.object({
    order: z.number(),                                   // orden en el menú y en las tarjetas
    icon: z.enum(['web', 'ecommerce', 'systems', 'chat', 'automation']),
    cat: z.enum(['web', 'ecommerce', 'systems', 'automation']), // categoría de proyectos para "Ejemplos reales"

    name: z.string(),        // nombre corto (menú, migas): "Tienda online"
    menuSub: z.string(),     // bajada en el menú
    need: z.string(),        // el problema, como lo diría el cliente: "Quiero vender por internet"
    offer: z.string(),       // la solución en una frase
    example: z.string(),     // ejemplos cortos para la tarjeta

    title: z.string(),       // título de la página (parte blanca)
    highlight: z.string(),   // continuación del título en verde
    description: z.string().max(170), // para Google y vistas previas

    features: z.array(z.object({ title: z.string(), desc: z.string() })).min(3),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),

    ctaTitle: z.string(),
    ctaDesc: z.string(),
  }),
})

export const collections = { servicios }
