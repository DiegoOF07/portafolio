// Título y descripción de los proyectos con página propia. Aparte de projects.ts porque el build
// también los usa para las vistas previas, y ahí no se pueden importar imágenes.
// Cada uno necesita su portada de 1200×630 en public/og/<slug>.jpg

interface ProjectMeta {
  title: Record<'es' | 'en', string>
  tagline: Record<'es' | 'en', string>
}

export const projectMeta = {
  'diskflow': {
    title: { es: 'DiskFlow, auditor visual de almacenamiento', en: 'DiskFlow, a visual storage auditor' },
    tagline: {
      es: 'Aplicación de escritorio que muestra en qué se va el espacio de un workspace de desarrollo (proyectos, dependencias, artefactos de build) mediante un treemap y una tabla sincronizados, sin modificar nunca tus archivos.',
      en: 'A desktop app that shows where the space goes in a development workspace (projects, dependencies, build artifacts) through a synchronized treemap and table, without ever modifying your files.',
    },
  },
  'dapa-logistica': {
    title: { es: 'Sistema administrativo de logística', en: 'Logistics management system' },
    tagline: {
      es: 'Plataforma para gestionar empleados, vehículos y cotizaciones de una empresa real de transporte.',
      en: 'A platform to manage the employees, vehicles and price quotes of a real transportation company.',
    },
  },
  'mcp-desde-cero': {
    title: { es: 'Cliente y servidor MCP desde cero', en: 'MCP client and server from scratch' },
    tagline: {
      es: 'Asistente conversacional que responde sobre recetas, inventario y alérgenos de un restaurante con un cliente capaz de hablar con cualquier servidor MCP y un servidor propio que resuelve el dominio.',
      en: "A conversational assistant that answers questions about a restaurant's recipes, inventory and allergens, with a client that can talk to any MCP server and a server of my own that handles the domain.",
    },
  },
  'fundacion-hannah': {
    title: { es: 'Sistema de gestión para Fundación Hannah', en: 'Management system for Fundación Hannah' },
    tagline: {
      es: 'Plataforma web para una ONG real con control de pacientes, donaciones, eventos y voluntarios, además de un sitio público para dar visibilidad a la fundación.',
      en: 'A web platform for a real non-profit to manage patients, donations, events and volunteers, plus a public website to give the foundation visibility.',
    },
  },
} satisfies Record<string, ProjectMeta>

export const projectPaths = (slug: string) => ({ es: `/proyectos/${slug}`, en: `/en/projects/${slug}` })

export const pageTitle = (title: string) => `${title} — Diego Flores`
