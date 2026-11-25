import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { FILES, expected, OUT } from '../scripts/migrate-public.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

test('public/ 10 件与 prototypes/v0.1 定点移植严格一致', () => {
  for (const f of FILES) {
    const pub = readFileSync(join(OUT, f), 'utf8')
    assert.equal(pub, expected(f), `public/${f} 与原型定点移植不一致`)
  }
  const idx = readFileSync(join(ROOT, 'public/index.html'), 'utf8')
  assert.ok(idx.includes('__VERSION_DISPLAY__'))
  const app = readFileSync(join(ROOT, 'public/app.js'), 'utf8')
  assert.ok(app.includes('window.FOP_APP'))
  assert.ok(app.includes('[foppal]'))
})
