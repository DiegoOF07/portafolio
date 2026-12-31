import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'
import { renderPage, renderRobots, renderSitemap, type PageMeta } from './build/pages'
import { messages } from './src/i18n/messages'
import { pageTitle, projectMeta, projectPaths } from './src/data/project-meta'

// /en/ con barra: Netlify redirige ahí desde /en, y la URL canónica no debe redirigir
const home = { es: '/', en: '/en/' }
const pages: Record<string, PageMeta> = {
  'index.html': { ...messages.es.meta, locale: 'es', paths: home, image: '/og-cover.png' },
  'en/index.html': { ...messages.en.meta, locale: 'en', paths: home, image: '/og-cover-en.png' },
  // Netlify la sirve con estado 404 en cualquier ruta sin archivo
  '404.html': { ...messages.es.meta, title: messages.es.notFound.pageTitle, locale: 'es', paths: home, image: '/og-cover.png', noindex: true },
}

// Archivo plano (diskflow.html y no diskflow/index.html): Netlify lo sirve sin redirigir a la barra final
for (const [slug, project] of Object.entries(projectMeta)) {
  const paths = projectPaths(slug)
  for (const locale of ['es', 'en'] as const) {
    pages[`${paths[locale].slice(1)}.html`] = {
      locale,
      title: pageTitle(project.title[locale]),
      description: project.tagline[locale],
      paths,
      image: `/og/${slug}.jpg`,
      imageAlt: project.title[locale],
    }
  }
}

// Emite el HTML de cada página con su vista previa a partir del index.html ya procesado
const sharedPages = (): Plugin => ({
  name: 'shared-pages',
  apply: (_, env) => env.command === 'build' && !env.isSsrBuild,
  enforce: 'post',
  generateBundle(_, bundle) {
    const index = bundle['index.html']
    if (index?.type !== 'asset') this.error('shared-pages: falta index.html en el bundle')
    const template = String(index.source)
    for (const [fileName, page] of Object.entries(pages)) {
      const source = renderPage(template, page)
      if (fileName === 'index.html') index.source = source
      else this.emitFile({ type: 'asset', fileName, source })
    }
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: renderRobots() })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap(Object.values(pages)) })
  },
})

export default defineConfig({
  plugins: [vue(), sharedPages()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
