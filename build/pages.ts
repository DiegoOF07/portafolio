// Las redes y muchos bots leen el HTML sin ejecutar JS: cada página necesita su propio archivo con sus metadatos.
// Al cambiar de dominio basta con editar SITE: el build lo aplica a todas las páginas, al sitemap y a robots.txt
export const SITE = 'https://diego-o-flores-portfolio.netlify.app'

export interface PageMeta {
  locale: 'es' | 'en'
  title: string
  description: string
  // Rutas de la misma página en cada idioma
  paths: Record<'es' | 'en', string>
  image: string
  imageAlt: string
  // La página 404 no se indexa ni tiene URL canónica
  noindex?: boolean
}

const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Diego Flores',
  url: `${SITE}/`,
  jobTitle: 'Full-Stack Developer',
  address: { '@type': 'PostalAddress', addressCountry: 'GT' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Universidad del Valle de Guatemala' },
  knowsAbout: ['Go', 'Vue', 'TypeScript', 'PostgreSQL', 'Model Context Protocol', 'CUDA'],
  sameAs: ['https://github.com/DiegoOF07', 'https://linkedin.com/in/diego-flores-gt'],
}

const OG_LOCALE = { es: 'es_GT', en: 'en_US' }

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Si index.html cambió y la etiqueta ya no está, que el build falle. Con función: un "$" en el texto no se interpreta
const swap = (html: string, pattern: RegExp, value: string) => {
  if (!pattern.test(html)) throw new Error(`pages: no se encontró ${pattern}`)
  return html.replace(pattern, () => value)
}

const headExtras = (page: PageMeta) =>
  page.noindex
    ? '  <meta name="robots" content="noindex" />\n  '
    : [
        `  <link rel="canonical" href="${SITE}${page.paths[page.locale]}" />`,
        `    <link rel="alternate" hreflang="x-default" href="${SITE}${page.paths.es}" />`,
        // "<" escapado: un texto no puede cerrar la etiqueta script
        `    <script type="application/ld+json">${JSON.stringify(PERSON).replace(/</g, '\\u003c')}</script>`,
        '  ',
      ].join('\n')

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`

export const renderSitemap = (pages: PageMeta[]) => {
  const urls = pages.filter((p) => !p.noindex).map((p) =>
    [
      '  <url>',
      `    <loc>${SITE}${p.paths[p.locale]}</loc>`,
      ...(['es', 'en'] as const).map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p.paths[l]}"/>`),
      '  </url>',
    ].join('\n'),
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

export const renderPage = (html: string, page: PageMeta): string => {
  const other = page.locale === 'es' ? 'en' : 'es'
  const set = (attr: 'name' | 'property', key: string, value: string) => (h: string) =>
    swap(h, new RegExp(`<meta ${attr}="${key}" content="[^"]*"`), `<meta ${attr}="${key}" content="${escape(value)}"`)
  const alternate = (lang: 'es' | 'en') => (h: string) =>
    swap(h, new RegExp(`hreflang="${lang}" href="[^"]*"`), `hreflang="${lang}" href="${SITE}${page.paths[lang]}"`)
  const steps = [
    (h: string) => swap(h, /<html lang="es">/, `<html lang="${page.locale}">`),
    (h: string) => swap(h, /<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`),
    set('name', 'description', page.description),
    set('property', 'og:title', page.title),
    set('property', 'og:description', page.description),
    set('property', 'og:image', `${SITE}${page.image}`),
    set('property', 'og:image:alt', page.imageAlt),
    set('property', 'og:url', `${SITE}${page.paths[page.locale]}`),
    set('property', 'og:locale', OG_LOCALE[page.locale]),
    set('property', 'og:locale:alternate', OG_LOCALE[other]),
    alternate('es'),
    alternate('en'),
    (h: string) => swap(h, /<\/head>/, `${headExtras(page)}</head>`),
  ]
  return steps.reduce((h, step) => step(h), html)
}
