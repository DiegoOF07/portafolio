import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'
import { renderPage, type PageMeta } from './build/pages'
import { messages } from './src/i18n/messages'
import { pageTitle, projectMeta, projectPaths } from './src/data/project-meta'

const pages: Record<string, PageMeta> = {
  'en/index.html': { ...messages.en.meta, locale: 'en', paths: { es: '/', en: '/en' }, image: '/og-cover-en.png' },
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
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const index = bundle['index.html']
    if (index?.type !== 'asset') this.error('shared-pages: falta index.html en el bundle')
    for (const [fileName, page] of Object.entries(pages)) {
      this.emitFile({ type: 'asset', fileName, source: renderPage(String(index.source), page) })
    }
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
