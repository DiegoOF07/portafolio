// Las redes leen el HTML sin ejecutar JS: cada página que se comparte necesita su propio archivo con su vista previa
export const SITE = 'https://diego-o-flores-portfolio.netlify.app'

export interface PageMeta {
  locale: 'es' | 'en'
  title: string
  description: string
  // Rutas de la misma página en cada idioma
  paths: Record<'es' | 'en', string>
  image: string
  imageAlt: string
}

const OG_LOCALE = { es: 'es_GT', en: 'en_US' }

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Si index.html cambió y la etiqueta ya no está, que el build falle. Con función: un "$" en el texto no se interpreta
const swap = (html: string, pattern: RegExp, value: string) => {
  if (!pattern.test(html)) throw new Error(`pages: no se encontró ${pattern}`)
  return html.replace(pattern, () => value)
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
  ]
  return steps.reduce((h, step) => step(h), html)
}
