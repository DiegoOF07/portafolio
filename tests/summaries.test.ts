import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/data/projects.ts', import.meta.url), 'utf8')
const summaries = [...source.matchAll(/^    summary: \{\n      es: '(.*)',\n      en: '(.*)',\n    \},/gm)]

test('los textos de las tarjetas miden parecido en los dos idiomas', () => {
  assert.equal(summaries.length, source.match(/^    summary: /gm)?.length)
  assert.ok(summaries.length > 0)
  for (const [, es, en] of summaries) {
    for (const text of [es, en]) assert.ok(text.length >= 190 && text.length <= 230, `${text.length}: ${text}`)
  }
})
