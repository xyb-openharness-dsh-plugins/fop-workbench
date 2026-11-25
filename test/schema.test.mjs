import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, tableNames } from '../lib/db.mjs'

test('schema 迁移完整落地，包含 FOP 专科表与公共基础表', () => {
  const db = openStore(':memory:')
  try {
    const tables = tableNames(db)
    for (const need of [
      'subjects', 'metric_defs', 'lab_results', 'fop_genetics', 'ho_imaging_assessments',
      'treatment_courses', 'flare_up_logs', 'trauma_prevention_logs', 'pulmonary_rehab_logs',
      'palovarotene_safety_logs', 'feelings_logs', 'visit_prep_items', 'trials_matches',
      'reports', 'hospitals', 'documents', 'meds', 'import_batches', 'import_candidates',
    ]) {
      assert.ok(tables.includes(need), `缺少表 ${need}`)
    }
  } finally {
    closeStore(db)
  }
})
