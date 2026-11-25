/* 进行性骨化性纤维发育不良（FOP · 小石宝 FopPal · 罕见病 #28）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * FOP 数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分级/分期推算类、危险度类或入选资格类列名；
 *   B. ACVR1 (ALK2) c.617G>A (R206H) 基因检测结果、双足大脚趾先天畸形记录与全身低剂量 CT 异位骨化（HO）影像描述仅在对应原文照录字段保存，工作台绝不推算；
 *   C. CRP、ESR、BAP、CTX-I、CAJIS、FOP-PFS、FVC 占预计值% 与急性发作自评等级（0-3 级）仅存客观数值与自带参考区间，不作自动判定；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 ACVR1 R206H(+) 口服帕罗伐汀维持期 / 脊柱与肩关节异位骨化伴 flare-up 监测）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 基因确诊或帕罗伐汀启治/随访锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「帕罗伐汀维持期随访起点」「ACVR1 确诊与防创伤随访起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- inflammation / bone_turnover / joint_function / thoracic_flare
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete_node（分类自评只画节点不连线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（化验百分比） / abs（评分/肺活量/自评绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联不良事件对照条目（无则 NULL）
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 炎性/骨代谢化验、关节功能与肺活量时序：可比组 = care_phase + method + org + unit，不做跨组合并 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 维持随访期 / 急性暴发期 / 帕罗伐汀维持期 / 激素短程冲击期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张检验/评估单自带参考下限
  ref_high      REAL,            -- 本张检验/评估单自带参考上限
  method        TEXT,            -- 免疫比浊法 / 魏氏法 / 化学发光法 / 门诊CAJIS量表 / 肺量计测定 / 自评记录
  org           TEXT,            -- 检验/评估机构或「本人自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、FOP 专属临床实体（7） ---------- */

/* 1. ACVR1 (ALK2) 基因检测与先天性大脚趾特征原话照录 */
CREATE TABLE IF NOT EXISTS fop_genetics (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  test_date                 TEXT,            -- 基因检测报告日期
  acvr1_variant_text        TEXT NOT NULL,   -- 如 ACVR1 (ALK2) c.617G>A (p.R206H) 杂合错义突变
  great_toe_feature_text    TEXT,            -- 先天性双足大脚趾短缩/外翻畸形病历原话
  first_ho_onset_text       TEXT,            -- 首发异位骨化年龄与部位原话
  involved_regions_text     TEXT,            -- 累积受累关节与解剖区域清单原话（如 颈椎、右髋关节、胸腰椎旁）
  contraindication_note     TEXT,            -- 绝对禁忌警示原话（严禁深部活检/肌注/异位骨切除/下颌阻滞麻醉）
  genetics_org              TEXT,
  report_ref                TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. 异位骨化（HO）影像与胸廓肺功能随访评估记录 */
CREATE TABLE IF NOT EXISTS ho_imaging_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  timepoint_label       TEXT NOT NULL,   -- baseline / maint_6m / maint_12m / post_flare / annual_followup
  modality_text         TEXT,            -- 全身低剂量CT (WBCT) / 局部MRI / 肺功能检查
  cajis_val             INTEGER,         -- 同期累积受累关节指数 CAJIS（0-30）
  fop_pfs_val           INTEGER,         -- 同期 FOP 身体功能评分
  fvc_pred_pct          REAL,            -- 同期肺活量占预计值百分比（%）
  ho_regions_summary    TEXT,            -- 新发或既有异位骨化部位分布原话
  imaging_note_verbatim TEXT,            -- 放射科/骨科/罕见病专科病历原话照录（不自动判定）
  scan_org              TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. 帕罗伐汀、短程糖皮质激素、NSAIDs 及呼吸安全康复治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- palovarotene / steroid_burst / nsaid / trial_drug / pulmonary_rehab / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 帕罗伐汀维持 / 急性暴发激素冲击 / 呼吸与防跌倒康复）
  regimen_text     TEXT,              -- 完整方案原话（如 帕罗伐汀 5mg qd 慢性维持；泼尼松 2mg/kg qd × 4天）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  session_count    INTEGER,           -- 康复或随访次数（无则 NULL）
  cycle_count      INTEGER,           -- 疗程/周期数（无则 NULL）
  cumulative_note  TEXT,              -- 给药要点、避光保湿或发作加量备注
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 维持随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 急性炎性暴发（Flare-up）自评与处置记录日志 */
CREATE TABLE IF NOT EXISTS flare_up_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  flare_level          INTEGER,         -- 急性发作自评等级（0-3 离散节点：0无/1轻/2中/3重）
  anatomical_site      TEXT,            -- 受累解剖部位（如 左肩胛下、颈后、右髋、下颌）
  trigger_note         TEXT,            -- 疑似诱因（轻微磕碰、上呼吸道病毒感染、疲劳或无明显诱因）
  steroid_window_note  TEXT,            -- 24-48 小时内联系专科医师与短程口服泼尼松医嘱执行备注
  swelling_pain_note   TEXT,            -- 局部肿胀、皮温、疼痛及关节活动受限自述
  emergency_flag       INTEGER DEFAULT 0, -- 是否涉及下颌/颈部/胸廓气道风险或高热提示（0 否 / 1 是）
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 5. 防创伤与急救禁忌核对日志 */
CREATE TABLE IF NOT EXISTS trauma_prevention_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  scenario_text         TEXT,            -- 就医/居家场景（如 疫苗接种、牙科洁牙、抽血静脉穿刺、居家防跌倒巡检）
  avoid_im_biopsy_ok    INTEGER DEFAULT 1, -- 是否已向医护声明严禁肌注/深部活检/手术切除异位骨（0 否 / 1 是）
  dental_airway_note    TEXT,            -- 牙科禁用下颌阻滞麻醉 / 插管需经鼻纤支镜等说明备注
  fall_guard_note       TEXT,            -- 浴室防滑垫、扶手、鞋具与出行护具核对
  emergency_card_carry  INTEGER DEFAULT 1, -- 是否随身携带中英文《FOP 急救禁忌卡》（0 否 / 1 是）
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 6. 胸廓受限肺活量（FVC%）与呼吸功能康复日志 */
CREATE TABLE IF NOT EXISTS pulmonary_rehab_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  fvc_pred_pct         REAL,            -- 当日测得肺活量占预计值百分比（%）
  spo2_pct             REAL,            -- 静息指脉氧饱和度（%）
  breathing_ex_note    TEXT,            -- 吹气球/腹式呼吸/激励式肺量计温和训练打卡（严禁暴力拉伸）
  sleep_airway_note    TEXT,            -- 夜间平卧气促、打鼾或晨起头痛观察
  assistive_gear_note  TEXT,            -- 居家穿衣辅助器、长柄抓物夹与坐姿减压垫使用情况
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. 帕罗伐汀（Palovarotene）与骨代谢安全随访日志 */
CREATE TABLE IF NOT EXISTS palovarotene_safety_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_phase_text   TEXT,            -- 慢性维持 5mg qd / 急性发作加量期 / 暂未启用帕罗伐汀
  bap_val              REAL,            -- 骨特异性碱性磷酸酶 BAP（μg/L）
  ctx_i_val            REAL,            -- I 型胶原交联 C 端肽 CTX-I（ng/mL）
  mucocutaneous_note   TEXT,            -- 皮肤干燥、唇炎、干眼、甲沟不适及保湿防晒护理记录
  epiphysis_safety_note TEXT,           -- 青少年骨骺闭合评估原话或成人骨密度随访备注
  dose_adjust_note     TEXT,            -- 医生关于维持/减量/暂停或防致畸随访的原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / flare_anxiety / mobility_stress / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 担心轻微磕碰诱发新骨化 / 关节活动受限情绪 / 校园或职场沟通 / 照护压力
  body          TEXT NOT NULL,
  author        TEXT,            -- 本人 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 CRP/ESR 波动 / 急性暴发频率 / FVC% 肺活量变化 / 帕罗伐汀皮肤干燥）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 患者/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- ACVR1基因检测报告 / 全身低剂量CT与异位骨化评估 / 炎性与骨代谢化验单 / 肺功能与专科随访小结
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_fop_genetics_profile ON fop_genetics(profile_key, test_date);
CREATE INDEX IF NOT EXISTS idx_ho_imaging_profile ON ho_imaging_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_flare_up_profile ON flare_up_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_trauma_prev_profile ON trauma_prevention_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_pulmonary_rehab_profile ON pulmonary_rehab_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_palovarotene_safety_profile ON palovarotene_safety_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
