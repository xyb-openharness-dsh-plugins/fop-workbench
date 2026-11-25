import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, bootstrapForExit, readDerivedStatus } from '../lib/db.mjs'

test('私密记录三出口隔离：看板/导出/AI 均严格剔除 is_private=1', () => {
  const db = openStore(':memory:')
  try {
    seedDemoData(db)
    for (const exit of ['dashboard', 'export', 'ai']) {
      const b = bootstrapForExit(db, exit)
      for (const p of b.profiles) {
        assert.equal(p.feelings.length, 0, `${exit} 出口不得包含私密感受`)
        assert.ok(p.privateCount >= 1)
      }
    }
    const derived = readDerivedStatus(db, 'profile-a', '2026-11-25')
    assert.equal(derived.profileKey, 'profile-a')
    assert.ok(derived.latestCrp != null)
    assert.ok(derived.privateCount >= 1)
  } finally {
    closeStore(db)
  }
})
