import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Workbench } from '../dsh/workbench.js'
import { createHandler, serveStandalone, checkDataDir } from '../dsh/server.js'

test('HTTP 服务与临床试验 / bootstrap / 禁区目录拦截', async () => {
  assert.equal(checkDataDir('/tmp').ok, false)
  assert.equal(checkDataDir('/Users/someone/Desktop').ok, false)
  assert.equal(checkDataDir('/Users/someone/Documents/fop-data').ok, true)

  const dir = mkdtempSync(join(tmpdir(), 'fop-srv-'))
  const wb = new Workbench({ root: dir }).open()
  const handler = createHandler({
    apiBase: '',
    publicDir: join(process.cwd(), 'public'),
    services: {
      version: '0.1.0',
      displayVersion: 'v0.1.0',
      buildDate: '2026-11-25',
      capabilities: ['bootstrap', 'health', 'trials'],
      bootstrap: () => wb.bootstrap(),
      trialMatch: (q) => wb.trialMatch(q),
      dataRoot: () => wb.dataRoot,
    },
  })
  const server = await serveStandalone({ port: 0, handler })
  const port = server.address().port
  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`).then((r) => r.json())
    assert.equal(health.ok, true)
    const boot = await fetch(`http://127.0.0.1:${port}/api/bootstrap`).then((r) => r.json())
    assert.equal(boot.profiles.length, 2)
    const trials = await fetch(`http://127.0.0.1:${port}/api/trials`).then((r) => r.json())
    assert.equal(trials.available, true)
    assert.ok(trials.records.length > 0)
  } finally {
    server.close()
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
