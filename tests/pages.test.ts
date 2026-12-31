import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderPage, renderRobots, renderSitemap, SITE, type PageMeta } from '../build/pages.ts'
import { projectMeta, projectPaths } from '../src/data/project-meta.ts'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const html = read('../index.html')
const base: PageMeta = { locale: 'en', title: 'T', description: 'D', imageAlt: 'A', image: '/og-cover-en.png', paths: { es: '/', en: '/en/' } }
const metaOf = (page: string) => (attr: string, key: string) => page.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1]

test('la página queda en su idioma con el título y la descripción dados', () => {
  const en = renderPage(html, base)
  const meta = metaOf(en)
  assert.match(en, /<html lang="en">/)
  assert.match(en, /<title>T<\/title>/)
  assert.equal(meta('name', 'description'), 'D')
  assert.equal(meta('property', 'og:title'), 'T')
  assert.equal(meta('property', 'og:description'), 'D')
  assert.equal(meta('property', 'og:image:alt'), 'A')
})

test('la vista previa de /en apunta a su URL, su idioma y su portada', () => {
  const meta = metaOf(renderPage(html, base))
  assert.equal(meta('property', 'og:url'), `${SITE}/en/`)
  assert.equal(meta('property', 'og:locale'), 'en_US')
  assert.equal(meta('property', 'og:locale:alternate'), 'es_GT')
  assert.equal(meta('property', 'og:image'), `${SITE}/og-cover-en.png`)
})

test('un proyecto en español enlaza sus dos versiones', () => {
  const page = renderPage(html, { ...base, locale: 'es', paths: projectPaths('diskflow') })
  assert.match(page, /<html lang="es">/)
  assert.equal(metaOf(page)('property', 'og:url'), `${SITE}/proyectos/diskflow`)
  assert.equal(metaOf(page)('property', 'og:locale'), 'es_GT')
  assert.ok(page.includes(`hreflang="es" href="${SITE}/proyectos/diskflow"`))
  assert.ok(page.includes(`hreflang="en" href="${SITE}/en/projects/diskflow"`))
})

test('los textos con comillas o "$" salen intactos', () => {
  const meta = metaOf(renderPage(html, { ...base, title: 'a "b" $& $1' }))
  assert.equal(meta('property', 'og:title'), 'a &quot;b&quot; $&amp; $1')
})

test('falla en voz alta si index.html cambia y una etiqueta ya no se encuentra', () => {
  assert.throws(() => renderPage('<html lang="es"><head></head></html>', base))
})

test('todo proyecto con página de detalle tiene su vista previa', () => {
  const details = read('../src/data/projects.ts').match(/^    detail: \{/gm)?.length
  assert.equal(Object.keys(projectMeta).length, details)
})

test('cada proyecto tiene una portada JPG de 1200×630', () => {
  for (const slug of Object.keys(projectMeta)) {
    const jpg = readFileSync(new URL(`../public/og/${slug}.jpg`, import.meta.url))
    // El segmento SOF guarda alto y ancho tras FF C0 (o C2), su longitud y la precisión
    let i = 2
    while (jpg[i + 1] !== 0xc0 && jpg[i + 1] !== 0xc2) i += 2 + jpg.readUInt16BE(i + 2)
    assert.deepEqual([jpg.readUInt16BE(i + 7), jpg.readUInt16BE(i + 5)], [1200, 630], slug)
  }
})

test('cada página declara su URL canónica y los datos de la persona', () => {
  const page = renderPage(html, base)
  assert.equal(page.match(/<link rel="canonical" href="([^"]*)"/)?.[1], `${SITE}/en/`)
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? '')
  assert.equal(data['@type'], 'Person')
  assert.doesNotMatch(page, /name="robots"/)
})

test('la página 404 no se indexa ni declara URL canónica', () => {
  const page = renderPage(html, { ...base, noindex: true })
  assert.match(page, /<meta name="robots" content="noindex"/)
  assert.doesNotMatch(page, /rel="canonical"/)
})

test('el sitemap lista las páginas indexables y robots.txt apunta a él', () => {
  const xml = renderSitemap([base, { ...base, locale: 'es' }, { ...base, noindex: true }])
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]), [`${SITE}/en/`, `${SITE}/`])
  assert.ok(renderRobots().includes(`Sitemap: ${SITE}/sitemap.xml`))
})
