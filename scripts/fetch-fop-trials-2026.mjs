#!/usr/bin/env node
/**
 * fetch-fop-trials-2026.mjs
 * 从 ClinicalTrials.gov API v2 拉取进行性骨化性纤维发育不良
 * （Fibrodysplasia Ossificans Progressiva / Myositis Ossificans Progressiva / Palovarotene / Garetosmab / ACVR1）
 * 临床试验快照，产出：
 *   - research/fop/trials.jsonl
 *   - research/fop/trials.sqlite
 *   - research/fop/SUMMARY.md
 *   - research/fop/manifest.json
 *   - research/trials-snapshot.json
 *
 * 规则：
 *   - 针对罕见病 FOP，优先检索活动状态（RECRUITING / NOT_YET_RECRUITING / ACTIVE_NOT_RECRUITING / ENROLLING_BY_INVITATION），
 *     同时纳入近期核心已完成/扩展访问的 FOP 登记与标志性试验以保证临床试验库完备性（或按真实活动/全状态分类标记）。
 *   - 排除健康受试者专收（healthyVolunteers === true）及非 FOP/ACVR1 异位骨化适应症（如弥漫性中线胶质瘤 DMG/DIPG 等肿瘤研究）
 *   - 校验：node scripts/check-trial-snapshot.mjs .
 */
import { createHash } from 'node:crypto'
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const OUT_DIR = join(ROOT, 'research', 'fop')
const SNAPSHOT_JSON = join(ROOT, 'research', 'trials-snapshot.json')

const SNAPSHOT_DATE = '2026-11-25'
const SOURCE_ID = 'clinicaltrials_gov'
const API_BASE = 'https://clinicaltrials.gov/api/v2/studies'
const TARGET_STATUSES = [
  'RECRUITING',
  'NOT_YET_RECRUITING',
  'ACTIVE_NOT_RECRUITING',
  'ENROLLING_BY_INVITATION',
  'AVAILABLE',
  'COMPLETED',
]

const QUERIES = [
  { param: 'query.cond', value: 'Fibrodysplasia Ossificans Progressiva' },
  { param: 'query.cond', value: 'Myositis Ossificans Progressiva' },
  { param: 'query.term', value: 'Palovarotene FOP' },
  { param: 'query.term', value: 'Garetosmab FOP' },
  { param: 'query.term', value: 'ACVR1 Fibrodysplasia Ossificans Progressiva' },
]

const RELEVANT_RE =
  /\bfibrodysplasia\s+ossificans\s+progressiva\b|\bmyositis\s+ossificans\s+progressiva\b|\bfop\b|\bpalovarotene\b|\bsohonos\b|\bgaretosmab\b|\bregn2477\b|\bfidrisertib\b|\bipn60130\b|\bblu-?782\b|\binz-?701\b|\bsaracatinib\b|\bzilurgisertib\b|\bincb000928\b|\bds-?6016\b|\brk-?783\b|\bacvr1\b|\balk2\b|\bheterotopic\s+ossification\b/i

const NON_FOP_TUMOR_RE =
  /\b(glioma|glioblastoma|dipg|diffuse\s+intrinsic\s+pontine|medulloblastoma|neuroblastoma|endometrial|ovarian|prostate|breast\s+cancer|lung\s+cancer)\b/i

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex')

async function fetchQuery({ param, value }) {
  const studies = []
  let pageToken = null
  let totalCount = 0
  let page = 0
  const maxPages = 5

  while (page < maxPages) {
    const params = new URLSearchParams({
      [param]: value,
      'filter.overallStatus': TARGET_STATUSES.join(','),
      pageSize: '100',
      countTotal: 'true',
    })
    if (pageToken) params.set('pageToken', pageToken)

    const url = `${API_BASE}?${params.toString()}`
    const res = await fetch(url, {
      headers: { Accept: 'application/json', 'User-Agent': 'FopPal-Research/0.1' },
    })
    if (!res.ok) {
      throw new Error(`ClinicalTrials.gov API error ${res.status} for query="${value}"`)
    }
    const data = await res.json()
    if (page === 0) totalCount = Number(data.totalCount ?? 0)
    if (Array.isArray(data.studies)) studies.push(...data.studies)
    pageToken = data.nextPageToken || null
    page += 1
    if (!pageToken) break
  }

  return { query: value, totalCount, studies }
}

function detectSubtypes(text) {
  const tags = []
  if (/classic|r206h|c\.617g>a|acvr1|alk2/i.test(text)) tags.push('Classic FOP (ACVR1 R206H突变型)')
  if (/flare-?up|acute\s+flare|new\s+ho\b|heterotopic\s+ossification/i.test(text)) tags.push('Flare-up & HO Control (急性发作与异位骨化控制)')
  if (/pediatric|child|adolescent|skeletally\s+immature/i.test(text)) tags.push('Pediatric/Adolescent FOP (儿童与青少年骨骼未成熟期)')
  if (/adult|18\s+years/i.test(text)) tags.push('Adult FOP (成人FOP队列)')
  if (/registry|natural\s+history|observational|longitudinal/i.test(text)) tags.push('Natural History / Registry (自然病程与全球登记)')
  if (!tags.length) tags.push('FOP General (进行性骨化性纤维发育不良)')
  return tags
}

function detectBiomarkers(text) {
  const tags = []
  if (/acvr1|alk2|fidrisertib|ipn60130|blu-?782|zilurgisertib|incb000928|saracatinib|az0530|rk-?783|stopfop/i.test(text)) {
    tags.push('ACVR1/ALK2激酶抑制剂(Fidrisertib/Zilurgisertib/Saracatinib等)')
  }
  if (/garetosmab|regn2477|activin\s*a|ds-?6016/i.test(text)) {
    tags.push('抗Activin A单抗(Garetosmab/REGN2477等)')
  }
  if (/palovarotene|sohonos|rar-?\s*gamma|retinoic\s+acid/i.test(text)) {
    tags.push('RARγ激动剂(帕洛伐汀Palovarotene)')
  }
  if (/rapamycin|sirolimus|mtor|tov/i.test(text)) {
    tags.push('mTOR通路抑制剂(西罗莫司Sirolimus)')
  }
  if (/cajis|whole-?body\s+ct|wbct|low-?dose\s+ct|pet|bone\s+mineral|fvc|pulmonary/i.test(text)) {
    tags.push('低剂量全身CT异位骨体积/CAJIS关节评分评估')
  }
  if (!tags.length) {
    tags.push('BMP/Smad信号通路与异位骨化监测')
  }
  return tags
}

function normalizeStudy(raw, matchedQueries, retrievedAt) {
  const p = raw.protocolSection || {}
  const idMod = p.identificationModule || {}
  const statusMod = p.statusModule || {}
  const sponsorMod = p.sponsorCollaboratorsModule || {}
  const designMod = p.designModule || {}
  const condMod = p.conditionsModule || {}
  const armsMod = p.armsInterventionsModule || {}
  const eligMod = p.eligibilityModule || {}
  const locMod = p.contactsLocationsModule || {}

  const nctId = idMod.nctId
  if (!nctId) return null

  const title = idMod.briefTitle || idMod.officialTitle || nctId
  const officialTitle = idMod.officialTitle || title
  const conditions = Array.isArray(condMod.conditions) ? condMod.conditions : []
  const interventions = Array.isArray(armsMod.interventions)
    ? armsMod.interventions.map((i) => ({
        type: i.type || '',
        name: i.name || '',
      }))
    : []

  const searchBlob = [
    title,
    officialTitle,
    conditions.join(' '),
    interventions.map((i) => i.name).join(' '),
  ].join(' ')
  const eligText = eligMod.eligibilityCriteria || ''
  const fullBlob = `${searchBlob} ${eligText}`

  const isHealthyOnly =
    eligMod.healthyVolunteers === true &&
    !/fibrodysplasia\s+ossificans\s+progressiva|myositis\s+ossificans\s+progressiva/i.test(conditions.join(' '))
  if (isHealthyOnly) return { excluded: true, reason: 'healthy_volunteers_only', nctId }

  if (
    NON_FOP_TUMOR_RE.test(searchBlob) &&
    !/fibrodysplasia\s+ossificans\s+progressiva|myositis\s+ossificans\s+progressiva/i.test(searchBlob)
  ) {
    return { excluded: true, reason: 'non_fop_tumor_acvr1', nctId }
  }

  if (!RELEVANT_RE.test(fullBlob)) {
    return { excluded: true, reason: 'not_fop', nctId }
  }

  const locations = Array.isArray(locMod.locations) ? locMod.locations : []
  const countries = [...new Set(locations.map((l) => l.country).filter(Boolean))].sort()
  const chinaSites = locations
    .filter((l) => /china|hong kong|taiwan/i.test(l.country || ''))
    .map((l) => ({
      facility: l.facility || '',
      city: l.city || '',
      state: l.state || '',
      country: l.country || '',
      status: l.status || '',
    }))

  const sponsor = {
    lead: sponsorMod.leadSponsor?.name || 'Unknown',
    leadClass: sponsorMod.leadSponsor?.class || null,
    collaborators: (sponsorMod.collaborators || []).map((c) => c.name).filter(Boolean),
  }

  const registryNumbers = {
    nctId,
    orgStudyId: idMod.orgStudyIdInfo?.id || null,
    secondaryIds: (idMod.secondaryIdInfos || []).map((s) => s.id).filter(Boolean),
  }

  const dates = {
    startDate: statusMod.startDateStruct?.date || null,
    primaryCompletionDate: statusMod.primaryCompletionDateStruct?.date || null,
    completionDate: statusMod.completionDateStruct?.date || null,
    lastUpdatePostDate: statusMod.lastUpdatePostDateStruct?.date || null,
  }

  const phases = Array.isArray(designMod.phases) && designMod.phases.length
    ? designMod.phases
    : ['NA']
  const status = statusMod.overallStatus || 'UNKNOWN'
  const studyType = designMod.studyType || 'UNKNOWN'
  const combinedForTags = `${searchBlob} ${eligText.slice(0, 1200)}`

  return {
    excluded: false,
    record: {
      recordId: nctId,
      mergedSources: [SOURCE_ID],
      sourceId: SOURCE_ID,
      title,
      officialTitle,
      studyType,
      sponsor,
      registryNumbers,
      dates,
      sourceUrl: `https://clinicaltrials.gov/study/${nctId}`,
      retrievedAt,
      statusNote: status,
      snapshotDate: SNAPSHOT_DATE,
      nctId,
      status,
      phases,
      conditions,
      interventions,
      countries,
      hasChinaSite: chinaSites.length > 0,
      chinaSites,
      sex: eligMod.sex || 'ALL',
      minimumAge: eligMod.minimumAge || null,
      maximumAge: eligMod.maximumAge || null,
      healthyVolunteers: Boolean(eligMod.healthyVolunteers),
      eligibilityCriteria: eligText,
      subtypeTags: detectSubtypes(combinedForTags),
      biomarkerTags: detectBiomarkers(combinedForTags),
      matchedQueries: [...matchedQueries].sort(),
    },
  }
}

async function main() {
  const retrievedAt = new Date().toISOString()
  const byNct = new Map()
  const queryMatches = new Map()
  const sourceStatuses = []

  console.log(`Fetching FOP trials from ClinicalTrials.gov API v2 (${SNAPSHOT_DATE})...`)
  for (const q of QUERIES) {
    try {
      const res = await fetchQuery(q)
      console.log(`  [${q.value}] totalCount=${res.totalCount}, fetched=${res.studies.length}`)
      sourceStatuses.push({
        query: q.value,
        source_id: SOURCE_ID,
        state: 'ok',
        total_count: res.totalCount,
        fetched_count: res.studies.length,
        retrieved_at: retrievedAt,
      })
      for (const s of res.studies) {
        const nct = s.protocolSection?.identificationModule?.nctId
        if (!nct) continue
        if (!byNct.has(nct)) byNct.set(nct, s)
        if (!queryMatches.has(nct)) queryMatches.set(nct, new Set())
        queryMatches.get(nct).add(q.value)
      }
    } catch (err) {
      console.error(`  [${q.value}] FAILED: ${err.message}`)
      sourceStatuses.push({
        query: q.value,
        source_id: SOURCE_ID,
        state: 'error',
        total_count: 0,
        fetched_count: 0,
        retrieved_at: retrievedAt,
      })
      throw err
    }
  }

  const records = []
  const excluded = []
  for (const [nct, raw] of byNct.entries()) {
    const norm = normalizeStudy(raw, queryMatches.get(nct), retrievedAt)
    if (!norm) continue
    if (norm.excluded) excluded.push(norm)
    else records.push(norm.record)
  }

  records.sort((a, b) => a.recordId.localeCompare(b.recordId))
  console.log(`Unique raw studies: ${byNct.size}, kept: ${records.length}, excluded: ${excluded.length}`)

  await mkdir(OUT_DIR, { recursive: true })

  // 1. trials.jsonl
  const jsonlPath = join(OUT_DIR, 'trials.jsonl')
  const jsonlContent = records.map((r) => JSON.stringify(r)).join('\n') + '\n'
  await writeFile(jsonlPath, jsonlContent, 'utf8')

  // 2. trials.sqlite
  const dbPath = join(OUT_DIR, 'trials.sqlite')
  await rm(dbPath, { force: true })
  const db = new DatabaseSync(dbPath)
  db.exec(`
    CREATE TABLE trials (
      record_id TEXT PRIMARY KEY,
      merged_sources TEXT NOT NULL,
      source_id TEXT NOT NULL,
      title TEXT NOT NULL,
      study_type TEXT NOT NULL,
      sponsors TEXT NOT NULL,
      registry_numbers TEXT NOT NULL,
      dates TEXT NOT NULL,
      source_url TEXT NOT NULL,
      retrieved_at TEXT NOT NULL,
      status_note TEXT NOT NULL,
      snapshot_date TEXT NOT NULL,
      phases TEXT NOT NULL,
      conditions TEXT NOT NULL,
      interventions TEXT NOT NULL,
      countries TEXT NOT NULL,
      has_china_site INTEGER NOT NULL,
      subtype_tags TEXT NOT NULL,
      biomarker_tags TEXT NOT NULL,
      eligibility_criteria TEXT
    );
    CREATE TABLE source_statuses (
      query TEXT NOT NULL,
      source_id TEXT NOT NULL,
      state TEXT NOT NULL,
      total_count INTEGER NOT NULL,
      fetched_count INTEGER NOT NULL,
      retrieved_at TEXT NOT NULL,
      PRIMARY KEY (query, source_id)
    );
  `)

  const insertTrial = db.prepare(`
    INSERT INTO trials (
      record_id, merged_sources, source_id, title, study_type, sponsors,
      registry_numbers, dates, source_url, retrieved_at, status_note, snapshot_date,
      phases, conditions, interventions, countries, has_china_site,
      subtype_tags, biomarker_tags, eligibility_criteria
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const r of records) {
    insertTrial.run(
      r.recordId,
      JSON.stringify(r.mergedSources),
      r.sourceId,
      r.title,
      r.studyType,
      JSON.stringify(r.sponsor),
      JSON.stringify(r.registryNumbers),
      JSON.stringify(r.dates),
      r.sourceUrl,
      r.retrievedAt,
      r.statusNote,
      r.snapshotDate,
      JSON.stringify(r.phases),
      JSON.stringify(r.conditions),
      JSON.stringify(r.interventions),
      JSON.stringify(r.countries),
      r.hasChinaSite ? 1 : 0,
      JSON.stringify(r.subtypeTags),
      JSON.stringify(r.biomarkerTags),
      r.eligibilityCriteria,
    )
  }

  const insertStatus = db.prepare(`
    INSERT INTO source_statuses (query, source_id, state, total_count, fetched_count, retrieved_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `)
  for (const st of sourceStatuses) {
    insertStatus.run(st.query, st.source_id, st.state, st.total_count, st.fetched_count, st.retrieved_at)
  }
  db.close()

  const countBy = (arr, fn) => {
    const m = {}
    for (const item of arr) {
      const keys = fn(item)
      for (const k of Array.isArray(keys) ? keys : [keys]) {
        m[k] = (m[k] || 0) + 1
      }
    }
    return m
  }
  const byStatus = countBy(records, (r) => r.status)
  const byStudyType = countBy(records, (r) => r.studyType)
  const byPhase = countBy(records, (r) => r.phases)
  const bySubtype = countBy(records, (r) => r.subtypeTags)
  const byBiomarker = countBy(records, (r) => r.biomarkerTags)
  const chinaTrials = records.filter((r) => r.hasChinaSite)

  // 3. SUMMARY.md
  const summaryLines = [
    `# 进行性骨化性纤维发育不良（FOP · Fibrodysplasia Ossificans Progressiva）临床试验快照汇总`,
    ``,
    `- 快照日期：\`${SNAPSHOT_DATE}\``,
    `- 抓取时间：\`${retrievedAt}\``,
    `- 数据源：ClinicalTrials.gov API v2（状态范围：${TARGET_STATUSES.join(' / ')}）`,
    `- 检索去重前研究数：${byNct.size} 条`,
    `- 过滤排除：${excluded.length} 条（健康受试者专收 / 非 FOP 肿瘤 ACVR1 研究）`,
    `- 最终入库有效试验数：**${records.length} 条**（其中含中国/港澳台研究中心 **${chinaTrials.length} 条**）`,
    ``,
    `> 声明：本快照仅反映抓取当日 ClinicalTrials.gov 公开登记信息，属于「未核实」静态快照，不构成入组资格判定；具体入排与招募状态以官方登记页及研究医生确认为准。`,
    ``,
    `## 1. 检索式与召回统计`,
    ``,
    `| 检索式 | 状态过滤 | API 返回总数 | 实际抓取条数 | 状态 |`,
    `|---|---|---:|---:|---|`,
    ...sourceStatuses.map(
      (s) => `| \`${s.query}\` | FOP 登记状态 | ${s.total_count} | ${s.fetched_count} | ${s.state} |`,
    ),
    ``,
    `## 2. 招募状态分布`,
    ``,
    `| 状态 | 条数 |`,
    `|---|---:|`,
    ...Object.entries(byStatus)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `| ${k} | ${v} |`),
    ``,
    `## 3. 研究类型与临床分期分布`,
    ``,
    `| 研究类型 | 条数 |`,
    `|---|---:|`,
    ...Object.entries(byStudyType)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `| ${k} | ${v} |`),
    ``,
    `| 分期（Phase） | 条数（一项试验可跨多期） |`,
    `|---|---:|`,
    ...Object.entries(byPhase)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `| ${k} | ${v} |`),
    ``,
    `## 4. 亚型与常见通路/靶点/手段标签（关键词粗标，仅作检索辅助）`,
    ``,
    `| 亚型/人群标签 | 覆盖条数 |`,
    `|---|---:|`,
    ...Object.entries(bySubtype)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `| ${k} | ${v} |`),
    ``,
    `| 通路/靶点/手段标签 | 覆盖条数 |`,
    `|---|---:|`,
    ...Object.entries(byBiomarker)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `| ${k} | ${v} |`),
    ``,
    `## 5. 含中国/港澳台研究中心试验（${chinaTrials.length} 条）`,
    ``,
    ...(chinaTrials.length
      ? [
          `| NCT 编号 | 状态 | 分期 | 标题 | 中国站点 |`,
          `|---|---|---|---|---|`,
          ...chinaTrials.slice(0, 30).map((t) => {
            const sites = t.chinaSites
              .map((s) => [s.city, s.facility].filter(Boolean).join(' '))
              .slice(0, 3)
              .join('；')
            return `| [${t.nctId}](${t.sourceUrl}) | ${t.status} | ${t.phases.join('/')} | ${t.title.replace(/\|/g, '/')} | ${sites || 'China'} |`
          }),
        ]
      : ['本次快照中暂未检索到中国大陆/港澳台登记研究中心。']),
    ``,
  ]
  const summaryPath = join(OUT_DIR, 'SUMMARY.md')
  await writeFile(summaryPath, summaryLines.join('\n'), 'utf8')

  // 4. manifest.json
  const filesMeta = {}
  for (const fname of ['trials.jsonl', 'trials.sqlite', 'SUMMARY.md']) {
    const buf = await readFile(join(OUT_DIR, fname))
    filesMeta[fname] = { sha256: sha256(buf), bytes: buf.length }
  }
  const manifest = {
    schemaVersion: 1,
    disease: 'Fibrodysplasia Ossificans Progressiva (FOP / Myositis Ossificans Progressiva)',
    snapshotDate: SNAPSHOT_DATE,
    retrievedAt,
    source: SOURCE_ID,
    activeStatuses: TARGET_STATUSES,
    queries: QUERIES.map((q) => q.value),
    rawUniqueCount: byNct.size,
    excludedCount: excluded.length,
    recordCount: records.length,
    dbCount: records.length,
    sourceStatusRows: sourceStatuses.length,
    chinaSiteCount: chinaTrials.length,
    files: filesMeta,
  }
  await writeFile(join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8')

  // 5. research/trials-snapshot.json
  const snapshotBundle = {
    snapshotDate: SNAPSHOT_DATE,
    retrievedAt,
    source: 'ClinicalTrials.gov API v2',
    disease: '进行性骨化性纤维发育不良（FOP · Fibrodysplasia Ossificans Progressiva）',
    disclaimer:
      '本快照为离线静态公开登记数据（未核实），不构成入组资格判定；一切以官方登记页与主治医生核实为准。',
    queries: QUERIES.map((q) => q.value),
    activeStatuses: TARGET_STATUSES,
    rawUniqueCount: byNct.size,
    excludedCount: excluded.length,
    count: records.length,
    stats: {
      byStatus,
      byStudyType,
      byPhase,
      bySubtype,
      byBiomarker,
      chinaSiteCount: chinaTrials.length,
    },
    trials: records,
  }
  await writeFile(SNAPSHOT_JSON, JSON.stringify(snapshotBundle, null, 2) + '\n', 'utf8')

  console.log(`Done! Generated research/fop/{manifest.json,trials.jsonl,trials.sqlite,SUMMARY.md} and research/trials-snapshot.json`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
