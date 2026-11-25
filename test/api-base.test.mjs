import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeApiBase, validateApiBase, buildApiUrl, guardStartupApiBase, detectForm } from '../lib/api-base.js'

test('apiBase 契约：standalone 与 hosted 双形态同源', () => {
  assert.equal(normalizeApiBase(''), '')
  assert.equal(normalizeApiBase('/api/fop/'), '/api/fop')
  assert.equal(detectForm(''), 'standalone')
  assert.equal(detectForm('/api/fop'), 'hosted')
  assert.equal(buildApiUrl('/api/fop', '/api/bootstrap'), '/api/fop/api/bootstrap')
  assert.equal(validateApiBase('/api').ok, false)
  assert.equal(validateApiBase('http://localhost:7828').ok, false)
  assert.equal(guardStartupApiBase('/api/fop').ok, true)
})
