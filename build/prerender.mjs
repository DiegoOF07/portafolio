// Escribe el contenido ya renderizado dentro de cada HTML de dist: los buscadores y bots que no ejecutan JS leen la página completa.
// En el navegador, main.ts monta la app encima; no se hidrata, porque el reloj y el progreso cambian en cada visita.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const DIST = 'dist'
const SSR = 'dist-ssr'
const SLOT = '<div id="app"></div>'

const { render } = await import(pathToFileURL(join(SSR, 'entry-server.js')).href)

for (const entry of readdirSync(DIST, { recursive: true })) {
  const file = String(entry).replaceAll('\\', '/')
  if (!file.endsWith('.html')) continue
  const html = readFileSync(join(DIST, file), 'utf8')
  if (!html.includes(SLOT)) throw new Error(`prerender: falta ${SLOT} en ${file}`)
  const path = `/${file.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')}`
  const body = await render(path)
  writeFileSync(join(DIST, file), html.replace(SLOT, () => `<div id="app">${body}</div>`))
  console.log(`prerender ${path}`)
}
rmSync(SSR, { recursive: true })
