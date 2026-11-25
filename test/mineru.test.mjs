import test from 'node:test'
import assert from 'node:assert/strict'
import { extractObservationCandidates, resolveMineruToken } from '../dsh/mineru.js'

test('MinerU 本机抽取 FOP 8 项核心指标与 Token 解析优先级', () => {
  const text = [
    '检验日期：2026-11-20',
    'C反应蛋白：3.6 mg/L',
    '血沉：11 mm/h',
    '骨特异性碱性磷酸酶：16.4 μg/L',
    'CTX-I：0.41 ng/mL',
    'CAJIS评分：14 分',
    'FVC占预计值：82.5 %',
  ].join('\n')
  const cands = extractObservationCandidates(text)
  const codes = cands.map((c) => c.payload.metricCode)
  assert.ok(codes.includes('CRP'))
  assert.ok(codes.includes('ESR'))
  assert.ok(codes.includes('BAP'))
  assert.ok(codes.includes('CTX_I'))
  assert.ok(codes.includes('CAJIS_SCORE'))
  assert.ok(codes.includes('FVC_PRED_PCT'))

  const tok = resolveMineruToken({
    readFileFn: () => 'file-secret-token',
    env: { MINERU_TOKEN: 'env-token' },
    tokenFile: '/tmp/fake-token',
  })
  assert.equal(tok.source, 'file')
  assert.equal(tok.token, 'file-secret-token')
})
