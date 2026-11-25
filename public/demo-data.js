/* 小石宝 FopPal · 进行性骨化性纤维发育不良（FOP · 罕见病 #28）演示种子数据
 * 声明：全部档案为虚构合成示例（0 患者访谈 · 0 临床审核），仅用于交互演示与本地自测。
 * 模拟档案 A：李先生（28 岁）ACVR1 R206H(+) 累积受累髋关节与颈椎，口服帕罗伐汀维持期随访
 * 模拟档案 B：王女士（16 岁）慢性进行性脊柱与肩关节异位骨化，伴急性炎性暴发 flare-up 评估与肺活量监测
 */
;(function (global) {
  'use strict'

  var METRIC_GROUPS = [
    { key: 'inflammation', title: '1. 炎性活动与暴发指标', desc: 'C 反应蛋白（CRP）与血沉（ESR）辅助记录急性炎性暴发前后全身炎症波动' },
    { key: 'bone_turnover', title: '2. 骨形成与骨吸收代谢', desc: '骨特异性碱性磷酸酶（BAP）与 I 型胶原交联 C 端肽（CTX-I）追踪异位骨代谢活性' },
    { key: 'joint_function', title: '3. 累积受累关节与躯体功能', desc: 'CAJIS 累积受累关节指数（0–30 分）与 FOP 身体功能评分（FOP-PFS）纵向追踪' },
    { key: 'thoracic_flare', title: '4. 胸廓肺活量与急性发作自评', desc: '胸廓受限肺活量占预计值百分比（FVC%）与急性发作自评等级（0–3 级离散节点不连线）' }
  ]

  var METRIC_DEFS = [
    {
      key: 'CRP',
      title: 'C 反应蛋白（CRP）',
      shortTitle: 'C反应蛋白 CRP',
      category: 'inflammation',
      catTitle: '炎性活动与暴发指标',
      unit: 'mg/L',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#8c3b2b',
      ctcaeTerm: '全身炎性反应对照',
      refNote: '常规参考上限常为 ≤ 5.0 或 ≤ 8.0 mg/L（以检验单为准）；急性暴发或感染期可明显升高',
      note: '同院同法追踪 CRP，便于区分局部暴发与合并感染'
    },
    {
      key: 'ESR',
      title: '红细胞沉降率（血沉 ESR）',
      shortTitle: '血沉 ESR',
      category: 'inflammation',
      catTitle: '炎性活动与暴发指标',
      unit: 'mm/h',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#b35c1e',
      ctcaeTerm: null,
      refNote: '成人参考范围常为男 0–15、女 0–20 mm/h（以本院检验单为准）；与 CRP 联合观察',
      note: '血沉变化较 CRP 略滞后，宜结合暴发部位与体温共同记录'
    },
    {
      key: 'BAP',
      title: '骨特异性碱性磷酸酶（BAP）',
      shortTitle: '骨碱性磷酸酶 BAP',
      category: 'bone_turnover',
      catTitle: '骨形成与骨吸收代谢',
      unit: 'μg/L',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#9a4b35',
      ctcaeTerm: null,
      refNote: '反映成骨细胞活性与新骨形成；青少年生长期基线高于成人，仅同龄同法对照',
      note: '帕罗伐汀维持期及暴发后随访常用骨形成标志物'
    },
    {
      key: 'CTX_I',
      title: 'I 型胶原交联 C 端肽（CTX-I）',
      shortTitle: '骨吸收标志 CTX-I',
      category: 'bone_turnover',
      catTitle: '骨形成与骨吸收代谢',
      unit: 'ng/mL',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#7a5c8f',
      ctcaeTerm: null,
      refNote: '反映骨吸收速率，建议清晨空腹固定时段采血，避免昼夜节律误差',
      note: '与 BAP 联用客观呈现骨转换平衡'
    },
    {
      key: 'CAJIS_SCORE',
      title: '累积受累关节指数（CAJIS）',
      shortTitle: 'CAJIS 关节指数',
      category: 'joint_function',
      catTitle: '累积受累关节与躯体功能',
      unit: '分',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2b6b78',
      ctcaeTerm: null,
      refNote: '0–30 分量表（覆盖 12 处外周关节与 3 处脊柱节段，0=未受累，1=部分受限，2=完全强直）',
      note: '建议由同一专科医师每 6–12 个月复评一次'
    },
    {
      key: 'FOP_PFS_SCORE',
      title: 'FOP 身体功能评分（FOP-PFS）',
      shortTitle: 'FOP-PFS 功能分',
      category: 'joint_function',
      catTitle: '累积受累关节与躯体功能',
      unit: '分',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#3b7a5e',
      ctcaeTerm: null,
      refNote: '0–100 标准化分值（越高代表穿衣/进食/移动等日常自理能力保留越好，以门诊量表为准）',
      note: '同步记录穿衣辅具、抓物夹等居家支持带来的生活便利'
    },
    {
      key: 'FVC_PRED_PCT',
      title: '胸廓受限肺活量占预计值（FVC%）',
      shortTitle: '肺活量 FVC%',
      category: 'thoracic_flare',
      catTitle: '胸廓肺活量与急性发作自评',
      unit: '%',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#4f6b82',
      ctcaeTerm: '限制性通气功能监测',
      refNote: '胸廓异位骨化可致限制性通气下降；常规参考 ≥ 80% 预计值，低于 60% 需强化呼吸科随访',
      note: '建议每年至少 1 次肺功能测定并记录夜间睡眠呼吸情况'
    },
    {
      key: 'FLARE_SEVERITY_LEVEL',
      title: '急性发作自评等级（0–3 级）',
      shortTitle: '急性发作自评',
      category: 'thoracic_flare',
      catTitle: '胸廓肺活量与急性发作自评',
      unit: '级',
      decimals: 0,
      chartMode: 'discrete_node',
      changeMode: 'abs',
      color: '#c44536',
      ctcaeTerm: '急性炎性暴发（Flare-up）',
      refNote: '离散节点不连线：0=无发作；1=轻度局部肿痛；2=中度伴关节受限；3=重度多部位或下颌/颈胸受累',
      note: '一旦出现 2–3 级发作或累及下颌/颈部，请 24 小时内联系专科医生'
    }
  ]

  var TRIAL_SNAPSHOT_META = {
    snapshotDate: '2026-11-25',
    source: 'ClinicalTrials.gov API v2',
    total: 19,
    chinaSiteCount: 2,
    note: '登记状态一律「未核实」，不是入组资格；已过滤健康受试者专收与非 FOP 研究'
  }

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT05090891',
      nctId: 'NCT05090891',
      title: 'To Assess the Efficacy, Safety, and Tolerability of INCB000928 in Participants With Fibrodysplasia Ossificans Progressiva',
      fullTitle: 'To Assess the Efficacy, Safety, and Tolerability of INCB000928 (Zilurgisertib) in Participants With Fibrodysplasia Ossificans Progressiva (PROGRESS)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Fibrodysplasia Ossificans Progressiva'],
      interventions: ['INCB000928 (Zilurgisertib)', 'Placebo'],
      countries: ['China', 'United States', 'United Kingdom', 'France', 'Japan'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isFopSpecific: true,
      purposeSummary: '评估高选择性口服 ALK2 (ACVR1) 抑制剂 INCB000928（Zilurgisertib）减少 FOP 患者新发异位骨体积的有效性与耐受性。',
      routeSummary: '口服片剂（每日给药），双盲安慰剂对照后进入开放标签扩展期。',
      regimenSummary: 'INCB000928 对比安慰剂，覆盖青少年及成人 ACVR1 突变型 FOP 患者；中国含北京儿童医院、上海同济医院、上海儿童医学中心站点（以官方登记页核实为准）。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05090891',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT05394116',
      nctId: 'NCT05394116',
      title: 'A Study to Assess Safety, Tolerability and Efficacy of Garetosmab Versus Placebo Administered Intravenously (IV) in Adult Participants With Fibrodysplasia Ossificans Progressiva (FOP)',
      fullTitle: 'OPTIMA: A Study to Assess Safety, Tolerability and Efficacy of Garetosmab Versus Placebo Administered Intravenously (IV) in Adult Participants With Fibrodysplasia Ossificans Progressiva (FOP)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Fibrodysplasia Ossificans Progressiva'],
      interventions: ['Garetosmab (REGN2477)', 'Placebo'],
      countries: ['China', 'Hong Kong', 'United States', 'Germany', 'Italy'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isFopSpecific: true,
      purposeSummary: '评估抗激活素 A 单克隆抗体 Garetosmab 在成人 FOP 患者中预防新发异位骨病灶的 III 期临床获益与安全性。',
      routeSummary: '每 4 周一次静脉输注（IV），避免任何肌肉注射操作。',
      regimenSummary: 'Garetosmab 3 mg/kg 或 10 mg/kg Q4W 对比安慰剂；中国含上海同济医院与香港玛丽医院中心（当前登记为在组随访未新招，需核官方页）。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05394116',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT03312634',
      nctId: 'NCT03312634',
      title: 'An Efficacy and Safety Study of Palovarotene for the Treatment of Fibrodysplasia Ossificans Progressiva (MOVE)',
      fullTitle: 'An Efficacy and Safety Study of Palovarotene for the Treatment of Fibrodysplasia Ossificans Progressiva (MOVE)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE3'],
      conditions: ['Fibrodysplasia Ossificans Progressiva'],
      interventions: ['Palovarotene'],
      countries: ['United States', 'Canada', 'United Kingdom', 'France', 'Japan'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isFopSpecific: true,
      purposeSummary: '评估口服选择性 RARγ 激动剂帕罗伐汀（Palovarotene）慢性维持联合急性发作加量方案对年均新发异位骨体积的影响。',
      routeSummary: '口服胶囊（慢性维持每日 5mg，急性暴发期短期加量后阶梯回调）。',
      regimenSummary: '单臂开放标签对比自然史队列（NHS），为帕罗伐汀临床随访与骨骺安全监测提供核心证据。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT03312634',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT05039515',
      nctId: 'NCT05039515',
      title: 'A Phase 2 Study of Fidrisertib (IPN60130) in Participants With Fibrodysplasia Ossificans Progressiva (FALKON)',
      fullTitle: 'FALKON: A Phase 2 Study to Evaluate the Efficacy and Safety of Fidrisertib (IPN60130) in Male and Female Participants With Fibrodysplasia Ossificans Progressiva',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Fibrodysplasia Ossificans Progressiva'],
      interventions: ['Fidrisertib (IPN60130)', 'Placebo'],
      countries: ['United States', 'United Kingdom', 'France', 'Spain', 'Australia'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isFopSpecific: true,
      purposeSummary: '评估口服高选择性 ALK2 抑制剂 Fidrisertib（IPN60130）在 FOP 患者中减少全身低剂量 CT 新发异位骨体积的疗效与安全性。',
      routeSummary: '口服给药（低剂量/高剂量组对比安慰剂）。',
      regimenSummary: '入组年龄 ≥ 5 岁经典型或非经典型 ACVR1 突变 FOP 患者，采用 WBCT 定量异位骨化进展。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05039515',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '模拟档案 A：李先生',
      ageYears: 28,
      tag: 'ACVR1 R206H(+) · 髋关节与颈椎受累 · 口服帕罗伐汀维持期随访',
      headline: '28 岁经典型 FOP 患者（ACVR1 c.617G>A p.R206H 杂合突变），累积受累颈椎与右侧髋关节；目前处于口服帕罗伐汀（Palovarotene 5mg qd）慢性维持期，近半年无明显急性炎性暴发，规律监测 CRP/ESR、BAP/CTX-I 与皮肤黏膜保湿护理。',
      anchorDate: '2025-11-15',
      anchorLabel: '帕罗伐汀维持期随访起点',
      actionPlan: '【医生原话照录】继续帕罗伐汀 5mg qd 随餐口服，做好防晒与唇部保湿；严禁任何肌肉注射、深部组织活检及异位骨手术切除；每 3 个月复查 CRP、ESR、BAP、CTX-I，每 12 个月复评 CAJIS 与低剂量全身 CT；如突发大关节或颈部红肿热痛，24 小时内联系门诊评估短程口服泼尼松与加量方案。',
      isDemo: true,
      genetics: {
        testDate: '2023-04-12',
        acvr1VariantText: 'ACVR1 (ALK2) 外显子 6 c.617G>A (p.Arg206His / R206H) 杂合致病性错义突变',
        greatToeFeatureText: '出生即见双足大脚趾短缩并轻度外翻畸形，X 线示近节趾骨发育异常',
        firstHoOnsetText: '7 岁右肩胛区跌倒磕碰后首次出现条索状软组织肿块，数月后骨化',
        involvedRegionsText: '颈椎（活动明显受限）、右侧髋关节（屈曲受限）、右肩胛背侧既有异位骨桥',
        contraindicationNote: '【急救绝对禁忌】严禁肌肉注射（IM）、深部组织活检、异位骨手术切除、暴力被动拉伸与牙科下颌阻滞麻醉；所有静脉穿刺须轻柔压迫止血。',
        subtypeLabel: '经典型 FOP · ACVR1 R206H(+) · 帕罗伐汀维持期',
        geneticsOrg: '北京协和医院医学遗传中心（模拟示例）',
        reportRef: 'GEN-FOP-20230412'
      },
      hoImagingAssessments: [
        {
          id: 'img-a1',
          assessedOn: '2025-11-10',
          timepointLabel: 'maint_baseline',
          modalityText: '全身低剂量 CT (WBCT) + 肺功能',
          cajisVal: 14,
          fopPfsVal: 72,
          fvcPredPct: 81.5,
          hoRegionsSummary: '颈椎后方、右肩胛背侧及右髋前外侧见成熟异位骨化灶，胸廓基本对称。',
          imagingNoteVerbatim: '【原话照录】既往右髋及颈椎异位骨化形态稳定，未见明确新生未成熟骨化影；CAJIS 评分 14/30，肺活量占预计值 81.5%。',
          scanOrg: '骨科与罕见病影像中心',
          note: '帕罗伐汀维持前基线评估'
        },
        {
          id: 'img-a2',
          assessedOn: '2026-10-28',
          timepointLabel: 'maint_12m',
          modalityText: '全身低剂量 CT (WBCT) + 肺功能',
          cajisVal: 14,
          fopPfsVal: 74,
          fvcPredPct: 82.0,
          hoRegionsSummary: '既往颈椎、右肩胛及右髋异位骨化灶体积与一年前相仿，未见新发异位骨化。',
          imagingNoteVerbatim: '【原话照录】复查低剂量全身 CT 较 2025-11 基线未见新增异位骨体积；CAJIS 稳定于 14/30，FOP-PFS 74 分，FVC 82.0%。',
          scanOrg: '骨科与罕见病影像中心',
          note: '维持期 12 个月复评平稳'
        }
      ],
      treatments: [
        {
          id: 'tr-a1',
          courseKind: 'palovarotene',
          title: '帕罗伐汀慢性维持',
          regimenText: '帕罗伐汀（Palovarotene）5mg 每日一次随餐口服',
          startDate: '2025-11-15',
          endDate: null,
          sessionCount: null,
          cycleCount: 12,
          cumulativeNote: '轻度皮肤与嘴唇干燥，外用凡士林与人工泪液可缓解',
          statusText: '维持随访中',
          org: '罕见病与骨科联合门诊',
          note: '无新增异位骨化，耐受良好'
        },
        {
          id: 'tr-a2',
          courseKind: 'steroid_burst',
          title: '右髋轻度暴发短程激素',
          regimenText: '口服泼尼松 2mg/kg/d × 4 天（24 小时内启动，未肌注）',
          startDate: '2026-03-08',
          endDate: '2026-03-11',
          sessionCount: null,
          cycleCount: 1,
          cumulativeNote: '右侧大腿外侧轻微拉伤诱发局部胀痛，短程口服后 5 天内消退',
          statusText: '已完成',
          org: '罕见病与骨科联合门诊',
          note: '未遗留新发关节受限'
        },
        {
          id: 'tr-a3',
          courseKind: 'pulmonary_rehab',
          title: '腹式呼吸与防跌倒辅具维护',
          regimenText: '每日温和腹式呼吸 15 分钟 + 穿衣辅具/防滑改造（禁被动拉伸）',
          startDate: '2026-01-01',
          endDate: null,
          sessionCount: 48,
          cycleCount: null,
          cumulativeNote: '居家浴室铺设防滑垫并安装扶手，外出随身携带中英文 FOP 急救禁忌卡',
          statusText: '进行中',
          org: '居家安全康复',
          note: '肺活量维持在 82%'
        }
      ],
      labs: [
        { id: 'la-1', metricKey: 'CRP', date: '2025-11-12', carePhase: '帕罗伐汀维持期', value: 6.2, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '协和检验科', note: '基线' },
        { id: 'la-2', metricKey: 'CRP', date: '2026-03-09', carePhase: '急性暴发期', value: 18.4, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '协和检验科', note: '右髋轻度暴发期' },
        { id: 'la-3', metricKey: 'CRP', date: '2026-06-15', carePhase: '帕罗伐汀维持期', value: 4.1, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '协和检验科', note: '恢复平稳' },
        { id: 'la-4', metricKey: 'CRP', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 3.4, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '协和检验科', note: '年度复查正常' },

        { id: 'la-5', metricKey: 'ESR', date: '2025-11-12', carePhase: '帕罗伐汀维持期', value: 14, unit: 'mm/h', refLow: 0, refHigh: 15, method: '魏氏法', org: '协和检验科', note: '' },
        { id: 'la-6', metricKey: 'ESR', date: '2026-03-09', carePhase: '急性暴发期', value: 32, unit: 'mm/h', refLow: 0, refHigh: 15, method: '魏氏法', org: '协和检验科', note: '暴发期升高' },
        { id: 'la-7', metricKey: 'ESR', date: '2026-06-15', carePhase: '帕罗伐汀维持期', value: 11, unit: 'mm/h', refLow: 0, refHigh: 15, method: '魏氏法', org: '协和检验科', note: '' },
        { id: 'la-8', metricKey: 'ESR', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 10, unit: 'mm/h', refLow: 0, refHigh: 15, method: '魏氏法', org: '协和检验科', note: '' },

        { id: 'la-9', metricKey: 'BAP', date: '2025-11-12', carePhase: '帕罗伐汀维持期', value: 21.6, unit: 'μg/L', refLow: 5.5, refHigh: 22.9, method: '化学发光法', org: '协和检验科', note: '基线偏高边缘' },
        { id: 'la-10', metricKey: 'BAP', date: '2026-03-09', carePhase: '急性暴发期', value: 26.8, unit: 'μg/L', refLow: 5.5, refHigh: 22.9, method: '化学发光法', org: '协和检验科', note: '暴发期轻度上升' },
        { id: 'la-11', metricKey: 'BAP', date: '2026-06-15', carePhase: '帕罗伐汀维持期', value: 17.4, unit: 'μg/L', refLow: 5.5, refHigh: 22.9, method: '化学发光法', org: '协和检验科', note: '' },
        { id: 'la-12', metricKey: 'BAP', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 15.8, unit: 'μg/L', refLow: 5.5, refHigh: 22.9, method: '化学发光法', org: '协和检验科', note: '维持平稳' },

        { id: 'la-13', metricKey: 'CTX_I', date: '2025-11-12', carePhase: '帕罗伐汀维持期', value: 0.48, unit: 'ng/mL', refLow: 0.14, refHigh: 0.58, method: '电化学发光', org: '协和检验科', note: '' },
        { id: 'la-14', metricKey: 'CTX_I', date: '2026-03-09', carePhase: '急性暴发期', value: 0.61, unit: 'ng/mL', refLow: 0.14, refHigh: 0.58, method: '电化学发光', org: '协和检验科', note: '' },
        { id: 'la-15', metricKey: 'CTX_I', date: '2026-06-15', carePhase: '帕罗伐汀维持期', value: 0.42, unit: 'ng/mL', refLow: 0.14, refHigh: 0.58, method: '电化学发光', org: '协和检验科', note: '' },
        { id: 'la-16', metricKey: 'CTX_I', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 0.39, unit: 'ng/mL', refLow: 0.14, refHigh: 0.58, method: '电化学发光', org: '协和检验科', note: '' },

        { id: 'la-17', metricKey: 'CAJIS_SCORE', date: '2025-11-10', carePhase: '帕罗伐汀维持期', value: 14, unit: '分', refLow: 0, refHigh: 30, method: '门诊CAJIS量表', org: '罕见病门诊', note: '颈椎与右髋受累' },
        { id: 'la-18', metricKey: 'CAJIS_SCORE', date: '2026-05-12', carePhase: '帕罗伐汀维持期', value: 14, unit: '分', refLow: 0, refHigh: 30, method: '门诊CAJIS量表', org: '罕见病门诊', note: '无新增受累关节' },
        { id: 'la-19', metricKey: 'CAJIS_SCORE', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 14, unit: '分', refLow: 0, refHigh: 30, method: '门诊CAJIS量表', org: '罕见病门诊', note: '年度复评稳定' },

        { id: 'la-20', metricKey: 'FOP_PFS_SCORE', date: '2025-11-10', carePhase: '帕罗伐汀维持期', value: 72, unit: '分', refLow: 0, refHigh: 100, method: 'FOP-PFS量表', org: '罕见病门诊', note: '' },
        { id: 'la-21', metricKey: 'FOP_PFS_SCORE', date: '2026-05-12', carePhase: '帕罗伐汀维持期', value: 73, unit: '分', refLow: 0, refHigh: 100, method: 'FOP-PFS量表', org: '罕见病门诊', note: '' },
        { id: 'la-22', metricKey: 'FOP_PFS_SCORE', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 74, unit: '分', refLow: 0, refHigh: 100, method: 'FOP-PFS量表', org: '罕见病门诊', note: '辅具协助自理改善' },

        { id: 'la-23', metricKey: 'FVC_PRED_PCT', date: '2025-11-10', carePhase: '帕罗伐汀维持期', value: 81.5, unit: '%', refLow: 80, refHigh: 120, method: '肺量计测定', org: '呼吸科肺功能室', note: '' },
        { id: 'la-24', metricKey: 'FVC_PRED_PCT', date: '2026-05-12', carePhase: '帕罗伐汀维持期', value: 81.8, unit: '%', refLow: 80, refHigh: 120, method: '肺量计测定', org: '呼吸科肺功能室', note: '' },
        { id: 'la-25', metricKey: 'FVC_PRED_PCT', date: '2026-10-28', carePhase: '帕罗伐汀维持期', value: 82.0, unit: '%', refLow: 80, refHigh: 120, method: '肺量计测定', org: '呼吸科肺功能室', note: '通气功能稳定' },

        { id: 'la-26', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2025-11-15', carePhase: '帕罗伐汀维持期', value: 0, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '无发作' },
        { id: 'la-27', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-03-08', carePhase: '急性暴发期', value: 2, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '右髋外侧局部肿痛，口服短程激素后缓解' },
        { id: 'la-28', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-06-15', carePhase: '帕罗伐汀维持期', value: 0, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '完全消退' },
        { id: 'la-29', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-11-10', carePhase: '帕罗伐汀维持期', value: 0, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '近期平稳无暴发' }
      ],
      flareUpLogs: [
        {
          id: 'fl-a1',
          loggedOn: '2026-03-08',
          flareLevel: 2,
          anatomicalSite: '右髋前外侧软组织',
          triggerNote: '上下台阶轻微牵拉，无明显外伤淤青',
          steroidWindowNote: '起病 12 小时内联系门诊，遵医嘱口服泼尼松 4 天并严格静养，未肌注',
          swellingPainNote: '局部温热胀痛，右髋屈曲较平日减少约 15°，第 5 天明显缓解',
          emergencyFlag: 0,
          note: '复查未见新发骨化影'
        },
        {
          id: 'fl-a2',
          loggedOn: '2026-11-10',
          flareLevel: 0,
          anatomicalSite: '全身无新发肿痛',
          triggerNote: '无',
          steroidWindowNote: '无需激素冲击，继续常规 5mg qd 维持',
          swellingPainNote: '日常办公与短途步行平稳',
          emergencyFlag: 0,
          note: '维持期平稳打卡'
        }
      ],
      traumaPreventionLogs: [
        {
          id: 'tp-a1',
          loggedOn: '2026-10-15',
          scenarioText: '秋季流感疫苗接种核对',
          avoidImBiopsyOk: 1,
          dentalAirwayNote: '已向社区接种医师出示 FOP 禁忌卡，核对采用皮下接种途径并避开既有骨化区',
          fallGuardNote: '接种后观察 30 分钟无局部硬结',
          emergencyCardCarry: 1,
          org: '社区预防保健门诊',
          note: '严格规避肌肉注射'
        },
        {
          id: 'tp-a2',
          loggedOn: '2026-11-05',
          scenarioText: '牙科常规洁牙与口腔检查',
          avoidImBiopsyOk: 1,
          dentalAirwayNote: '提前声明禁用下颌阻滞麻醉，操作中控制张口幅度避免颞下颌关节过度牵拉',
          fallGuardNote: '牙椅上下由家属协助防滑',
          emergencyCardCarry: 1,
          org: '口腔医院特需门诊',
          note: '全程无创平稳完成'
        }
      ],
      pulmonaryRehabLogs: [
        {
          id: 'pu-a1',
          loggedOn: '2026-10-28',
          fvcPredPct: 82.0,
          spo2Pct: 98,
          breathingExNote: '每日腹式呼吸与激励式肺量计练习 15 分钟',
          sleepAirwayNote: '夜间平卧无憋醒、无晨起头痛',
          assistiveGearNote: '穿袜器与长柄抓物夹日常使用良好',
          note: '胸廓通气功能维持良好'
        }
      ],
      palovaroteneSafetyLogs: [
        {
          id: 'pa-a1',
          assessedOn: '2026-10-28',
          regimenPhaseText: '慢性维持 5mg qd',
          bapVal: 15.8,
          ctxIVal: 0.39,
          mucocutaneousNote: '口唇轻度干裂与手背干燥，规律涂抹无香润肤霜与人工泪液后耐受良好',
          epiphysisSafetyNote: '成人骨骼已完全成熟，年度骨密度复查平稳',
          doseAdjustNote: '医生确认维持 5mg qd 剂量不变，继续避光防晒与每季度复查',
          org: '罕见病与骨科联合门诊',
          note: '耐受性佳'
        }
      ],
      meds: [
        { id: 'med-a1', name: '帕罗伐汀胶囊（Palovarotene）', schedule: '5mg 口服 每日一次（随餐）', since: '2025-11-15', note: '慢性维持期；避光保湿，严格避孕随访' },
        { id: 'med-a2', name: '塞来昔布胶囊（备用）', schedule: '急性轻度肿痛时遵医嘱短期口服', since: '2025-11-15', note: '仅在专科医生指导下作为暴发期辅助' }
      ],
      visitPrep: [
        { id: 'vp-a1', itemKind: 'question', content: '维持帕罗伐汀 12 个月后 WBCT 未见新发骨化，下一步是否继续 5mg qd 原剂量？', sourceRef: '2026-10-28 低剂量 CT 与 BAP/CTX-I 均平稳', selectedForExport: true, addedOn: '2026-11-12', answered: false },
        { id: 'vp-a2', itemKind: 'question', content: '近期嘴唇与眼表偏干，是否需要加用眼科人工泪液或调整皮肤护理方案？', sourceRef: '帕罗伐汀皮肤黏膜随访日志', selectedForExport: true, addedOn: '2026-11-15', answered: false }
      ],
      feelings: [
        { id: 'feel-a1', kind: 'feel', notedOn: '2026-11-08', topic: '地铁通勤防撞焦虑', body: '早高峰坐地铁时总下意识护着右侧髋部，很怕被人撞倒诱发新一次暴发，好在公司同意错峰上班。', author: '本人', private: true }
      ],
      reports: [
        {
          id: 'rep-a1',
          title: 'ACVR1 (ALK2) 基因测序确诊报告',
          kind: 'ACVR1基因检测报告',
          reportedOn: '2023-04-12',
          sourceState: '原件已登记',
          keyFinding: '检出 ACVR1 基因 c.617G>A (p.R206H) 杂合错义突变，符合经典型 FOP 分子特征；双足大脚趾先天性短缩外翻。',
          fullText: '【检测项目】ACVR1 (NM_001105.5) 全外显子 Sanger 测序\n【检出变异】c.617G>A (p.Arg206His, R206H)，杂合，致病性（Pathogenic）\n【临床附注】结合先天性双足大脚趾短缩外翻畸形及颈背/右髋异位骨化史，符合经典型进行性骨化性纤维发育不良（FOP）。严禁深部组织活检、肌肉注射与异位骨手术切除。'
        },
        {
          id: 'rep-a2',
          title: '2026-10 全身低剂量 CT 与肺功能年度复查小结',
          kind: '全身低剂量CT与异位骨化评估',
          reportedOn: '2026-10-28',
          sourceState: '原件已登记',
          keyFinding: '颈椎、右肩胛及右髋既往异位骨化灶较 2025-11 稳定，无新发异位骨体积；CAJIS 14/30，FVC 82.0%。',
          fullText: '【检查方式】全身低剂量 CT（WBCT）三维重建 + 肺量计测定\n【影像原话】既往颈椎棘突旁、右肩胛背侧及右髋前外侧异位骨桥形态与 2025-11-10 基线一致，未见新发软组织钙化或未成熟骨化灶。\n【功能摘要】CAJIS = 14/30；FOP-PFS = 74；FVC 占预计值 82.0%，静息 SpO2 98%。'
        }
      ],
      docs: [
        { id: 'doc-a1', name: 'ACVR1_R206H_基因确诊报告.pdf', docType: '基因检测原件', docDate: '2023-04-12', state: '已核对' },
        { id: 'doc-a2', name: '20261028_全身低剂量CT与肺功能.pdf', docType: '影像与肺功能', docDate: '2026-10-28', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-a1', name: '北京协和医院（模拟示例）', dept: '罕见病医学科 / 骨科', contact: '随身携带中英文 FOP 急救禁忌卡', ver: 1 }
      ],
      savedTrials: ['NCT05090891', 'NCT05394116']
    },
    {
      id: 'profile-b',
      name: '模拟档案 B：王女士',
      ageYears: 16,
      tag: '慢性进行性脊柱与肩关节异位骨化 · 伴急性暴发 flare-up 评估与肺活量监测',
      headline: '16 岁青少年 FOP 患者（ACVR1 R206H(+)），存在慢性进行性胸腰椎旁与双侧肩关节异位骨化，伴轻中度胸廓活动受限；近期发生左肩胛下急性炎性暴发（2–3 级），正在重点监测 CRP/ESR、急性暴发激素处置及 FVC% 肺活量变化，并评估青少年临床研究机会。',
      anchorDate: '2026-08-20',
      anchorLabel: '近阶段急性暴发与肺活量强化监测起点',
      actionPlan: '【医生原话照录】急性暴发期起病 24 小时内遵医嘱启动短程口服泼尼松（2mg/kg/d × 4 天）联合护胃；因尚处青少年骨骼发育阶段，暂重点评估骨骺成熟度后再讨论靶向维持或临床试验；严禁肌肉注射、深部活检及强行拉伸肩背；每 3 个月监测肺活量 FVC% 与夜间血氧。',
      isDemo: true,
      genetics: {
        testDate: '2016-09-05',
        acvr1VariantText: 'ACVR1 (ALK2) c.617G>A (p.R206H) 杂合错义突变',
        greatToeFeatureText: '出生即见双足大脚趾短缩外翻畸形，伴单趾骨融合特征',
        firstHoOnsetText: '5 岁上背部自发性炎性包块（曾险被误判为软组织肿瘤，幸免活检）',
        involvedRegionsText: '胸腰椎旁骨桥、左肩关节（外展受限）、右肩胛区及轻度胸廓活动受限',
        contraindicationNote: '【急救绝对禁忌】严禁深部活检、肌肉注射、异位骨手术切除与牙科下颌阻滞麻醉；青少年在校严禁体育对抗与高处跌落风险活动。',
        subtypeLabel: '青少年 FOP · 脊柱与肩关节受累 · 急性暴发与肺活量监测',
        geneticsOrg: '上海儿童医学中心遗传代谢科（模拟示例）',
        reportRef: 'GEN-FOP-20160905'
      },
      hoImagingAssessments: [
        {
          id: 'img-b1',
          assessedOn: '2026-05-18',
          timepointLabel: 'annual_followup',
          modalityText: '胸背部低剂量 CT + 肺功能',
          cajisVal: 17,
          fopPfsVal: 64,
          fvcPredPct: 68.5,
          hoRegionsSummary: '胸椎 T4–T11 棘突旁及双侧肩胛区见条索状异位骨桥，胸廓扩张度轻中度受限。',
          imagingNoteVerbatim: '【原话照录】胸腰椎旁及双肩胛区既往异位骨化明确；CAJIS 17/30，限制性通气改变，FVC 占预计值 68.5%。',
          scanOrg: '罕见病影像与肺功能中心',
          note: '春季常规复查'
        },
        {
          id: 'img-b2',
          assessedOn: '2026-11-02',
          timepointLabel: 'post_flare',
          modalityText: '肩背部局部 MRI + 肺功能复评',
          cajisVal: 18,
          fopPfsVal: 60,
          fvcPredPct: 64.2,
          hoRegionsSummary: '左肩胛下区软组织水肿信号仍存在，提示急性暴发亚急性期，暂未见致密骨桥形成。',
          imagingNoteVerbatim: '【原话照录】左肩胛下肌筋膜高信号水肿较 10 月初略减退；FVC 占预计值 64.2%，建议继续呼吸训练并严防呼吸道感染。',
          scanOrg: '罕见病影像与肺功能中心',
          note: '暴发后复评'
        }
      ],
      treatments: [
        {
          id: 'tr-b1',
          courseKind: 'steroid_burst',
          title: '左肩胛下急性暴发激素冲击',
          regimenText: '口服泼尼松 2mg/kg/d × 4 天 + 奥美拉唑护胃',
          startDate: '2026-10-08',
          endDate: '2026-10-11',
          sessionCount: null,
          cycleCount: 1,
          cumulativeNote: '受凉上呼吸道感染后第 3 天诱发左肩胛下红肿热痛，18 小时内启动口服激素',
          statusText: '已完成',
          org: '上海同济医院骨科罕见病门诊（模拟示例）',
          note: '疼痛肿胀明显减轻，进入亚急性观察'
        },
        {
          id: 'tr-b2',
          courseKind: 'nsaid',
          title: '暴发后短程抗炎对症',
          regimenText: '塞来昔布 100mg bid 餐后口服（暴发后 10 天）',
          startDate: '2026-10-12',
          endDate: '2026-10-22',
          sessionCount: null,
          cycleCount: 1,
          cumulativeNote: '辅助缓解肩背僵硬与局部压痛，无消化道不适',
          statusText: '已完成',
          org: '上海同济医院骨科罕见病门诊（模拟示例）',
          note: ''
        },
        {
          id: 'tr-b3',
          courseKind: 'pulmonary_rehab',
          title: '胸廓肺活量监测与腹式呼吸训练',
          regimenText: '每日温和激励式肺量计 + 夜间指脉氧抽测（严禁胸廓挤压与拉伸）',
          startDate: '2026-08-20',
          endDate: null,
          sessionCount: 60,
          cycleCount: null,
          cumulativeNote: '预防秋冬季流感与肺炎，外出佩戴口罩并备好急救禁忌卡',
          statusText: '进行中',
          org: '呼吸康复与居家照护',
          note: '密切跟踪 FVC% 维持在 64% 以上'
        }
      ],
      labs: [
        { id: 'lb-1', metricKey: 'CRP', date: '2026-05-18', carePhase: '维持随访期', value: 5.4, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '同济检验科', note: '平稳期' },
        { id: 'lb-2', metricKey: 'CRP', date: '2026-08-22', carePhase: '急性暴发期', value: 22.6, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '同济检验科', note: '背腰部轻中度暴发' },
        { id: 'lb-3', metricKey: 'CRP', date: '2026-10-09', carePhase: '急性暴发期', value: 38.5, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '同济检验科', note: '左肩胛下暴发高峰' },
        { id: 'lb-4', metricKey: 'CRP', date: '2026-11-02', carePhase: '激素短程冲击期', value: 11.2, unit: 'mg/L', refLow: 0, refHigh: 8, method: '免疫比浊法', org: '同济检验科', note: '较峰值明显回落' },

        { id: 'lb-5', metricKey: 'ESR', date: '2026-05-18', carePhase: '维持随访期', value: 16, unit: 'mm/h', refLow: 0, refHigh: 20, method: '魏氏法', org: '同济检验科', note: '' },
        { id: 'lb-6', metricKey: 'ESR', date: '2026-08-22', carePhase: '急性暴发期', value: 36, unit: 'mm/h', refLow: 0, refHigh: 20, method: '魏氏法', org: '同济检验科', note: '' },
        { id: 'lb-7', metricKey: 'ESR', date: '2026-10-09', carePhase: '急性暴发期', value: 54, unit: 'mm/h', refLow: 0, refHigh: 20, method: '魏氏法', org: '同济检验科', note: '暴发高峰' },
        { id: 'lb-8', metricKey: 'ESR', date: '2026-11-02', carePhase: '激素短程冲击期', value: 24, unit: 'mm/h', refLow: 0, refHigh: 20, method: '魏氏法', org: '同济检验科', note: '回落中' },

        { id: 'lb-9', metricKey: 'BAP', date: '2026-05-18', carePhase: '维持随访期', value: 38.2, unit: 'μg/L', refLow: 15, refHigh: 50, method: '化学发光法', org: '同济检验科', note: '青少年基线' },
        { id: 'lb-10', metricKey: 'BAP', date: '2026-10-09', carePhase: '急性暴发期', value: 58.6, unit: 'μg/L', refLow: 15, refHigh: 50, method: '化学发光法', org: '同济检验科', note: '暴发期成骨活性升高' },
        { id: 'lb-11', metricKey: 'BAP', date: '2026-11-02', carePhase: '激素短程冲击期', value: 44.5, unit: 'μg/L', refLow: 15, refHigh: 50, method: '化学发光法', org: '同济检验科', note: '有所回落' },

        { id: 'lb-12', metricKey: 'CTX_I', date: '2026-05-18', carePhase: '维持随访期', value: 0.72, unit: 'ng/mL', refLow: 0.25, refHigh: 1.0, method: '电化学发光', org: '同济检验科', note: '' },
        { id: 'lb-13', metricKey: 'CTX_I', date: '2026-10-09', carePhase: '急性暴发期', value: 0.96, unit: 'ng/mL', refLow: 0.25, refHigh: 1.0, method: '电化学发光', org: '同济检验科', note: '' },
        { id: 'lb-14', metricKey: 'CTX_I', date: '2026-11-02', carePhase: '激素短程冲击期', value: 0.78, unit: 'ng/mL', refLow: 0.25, refHigh: 1.0, method: '电化学发光', org: '同济检验科', note: '' },

        { id: 'lb-15', metricKey: 'CAJIS_SCORE', date: '2026-05-18', carePhase: '维持随访期', value: 17, unit: '分', refLow: 0, refHigh: 30, method: '门诊CAJIS量表', org: '罕见病门诊', note: '胸腰椎与双肩受累' },
        { id: 'lb-16', metricKey: 'CAJIS_SCORE', date: '2026-11-02', carePhase: '激素短程冲击期', value: 18, unit: '分', refLow: 0, refHigh: 30, method: '门诊CAJIS量表', org: '罕见病门诊', note: '左肩外展略受限' },

        { id: 'lb-17', metricKey: 'FOP_PFS_SCORE', date: '2026-05-18', carePhase: '维持随访期', value: 64, unit: '分', refLow: 0, refHigh: 100, method: 'FOP-PFS量表', org: '罕见病门诊', note: '' },
        { id: 'lb-18', metricKey: 'FOP_PFS_SCORE', date: '2026-11-02', carePhase: '激素短程冲击期', value: 60, unit: '分', refLow: 0, refHigh: 100, method: 'FOP-PFS量表', org: '罕见病门诊', note: '暴发恢复期梳头穿衣需协助' },

        { id: 'lb-19', metricKey: 'FVC_PRED_PCT', date: '2026-05-18', carePhase: '维持随访期', value: 68.5, unit: '%', refLow: 80, refHigh: 120, method: '肺量计测定', org: '呼吸科肺功能室', note: '轻中度限制性通气' },
        { id: 'lb-20', metricKey: 'FVC_PRED_PCT', date: '2026-08-22', carePhase: '急性暴发期', value: 66.0, unit: '%', refLow: 80, refHigh: 120, method: '肺量计测定', org: '呼吸科肺功能室', note: '' },
        { id: 'lb-21', metricKey: 'FVC_PRED_PCT', date: '2026-11-02', carePhase: '激素短程冲击期', value: 64.2, unit: '%', refLow: 80, refHigh: 120, method: '肺量计测定', org: '呼吸科肺功能室', note: '持续监测并加强温和呼吸训练' },

        { id: 'lb-22', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-05-18', carePhase: '维持随访期', value: 0, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '无发作' },
        { id: 'lb-23', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-08-22', carePhase: '急性暴发期', value: 2, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '背腰部中度肿痛' },
        { id: 'lb-24', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-10-08', carePhase: '急性暴发期', value: 3, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '左肩胛下及胸背明显红肿热痛，已启动短程口服激素' },
        { id: 'lb-25', metricKey: 'FLARE_SEVERITY_LEVEL', date: '2026-11-02', carePhase: '激素短程冲击期', value: 1, unit: '级', refLow: 0, refHigh: 3, method: '自评记录', org: '本人自录', note: '明显消肿，仅余轻度酸胀' }
      ],
      flareUpLogs: [
        {
          id: 'fl-b1',
          loggedOn: '2026-10-08',
          flareLevel: 3,
          anatomicalSite: '左肩胛下及左侧胸背',
          triggerNote: '受凉病毒性感冒第 3 天诱发',
          steroidWindowNote: '起病 18 小时内经门诊确认，口服泼尼松 2mg/kg/d × 4 天 + 护胃',
          swellingPainNote: '局部明显肿胀发烫、夜间翻身痛，左上肢抬举受限',
          emergencyFlag: 1,
          note: '涉及胸背区，重点同步观察呼吸与 SpO2'
        },
        {
          id: 'fl-b2',
          loggedOn: '2026-11-02',
          flareLevel: 1,
          anatomicalSite: '左肩胛下',
          triggerNote: '前次暴发恢复期',
          steroidWindowNote: '短程激素与塞来昔布已结束，观察自然消退',
          swellingPainNote: '皮温恢复正常，轻度酸胀',
          emergencyFlag: 0,
          note: '继续居家静养与腹式呼吸'
        }
      ],
      traumaPreventionLogs: [
        {
          id: 'tp-b1',
          loggedOn: '2026-09-01',
          scenarioText: '高一新学期校园安全沟通',
          avoidImBiopsyOk: 1,
          dentalAirwayNote: '已向班主任与校医室递交《FOP 急救绝对禁忌说明》，申请免体测与一楼教室/电梯通道',
          fallGuardNote: '课间错峰上下楼，书包改为拉杆式减负',
          emergencyCardCarry: 1,
          org: '校园医务室与家校沟通',
          note: '已留存家长与专科医院紧急联络方式'
        }
      ],
      pulmonaryRehabLogs: [
        {
          id: 'pu-b1',
          loggedOn: '2026-11-02',
          fvcPredPct: 64.2,
          spo2Pct: 97,
          breathingExNote: '激励式肺量计每日 2 次 × 10 分钟，吹气温和不憋气',
          sleepAirwayNote: '略垫高枕头睡眠安稳，静息 SpO2 97%，无晨起头痛',
          assistiveGearNote: '使用长柄梳子与前开扣校服，减少肩关节勉强抬举',
          note: '下月复查肺功能与夜间血氧趋势'
        }
      ],
      palovaroteneSafetyLogs: [
        {
          id: 'pa-b1',
          assessedOn: '2026-11-02',
          regimenPhaseText: '暂未启用帕罗伐汀（青少年骨骺评估中）',
          bapVal: 44.5,
          ctxIVal: 0.78,
          mucocutaneousNote: '无药物相关皮肤干燥',
          epiphysisSafetyNote: '【医生原话】左腕及膝关节骨龄提示骨骺接近闭合，待完全闭合后与家属讨论长期疾病修饰方案或临床研究入组',
          doseAdjustNote: '当前以防创伤、暴发期短程激素与呼吸康复为主',
          org: '上海同济医院骨科罕见病门诊（模拟示例）',
          note: '同步关注 NCT05090891 中国多中心 II 期研究'
        }
      ],
      meds: [
        { id: 'med-b1', name: '泼尼松片（急性暴发应急备用）', schedule: '仅在大关节/躯干/下颌暴发 24h 内遵医嘱 2mg/kg/d × 4 天口服', since: '2026-05-18', note: '常备居家应急，严禁自行长期服用' },
        { id: 'med-b2', name: '维生素 D3 + 钙剂（日常营养支持）', schedule: '按门诊营养建议口服', since: '2026-05-18', note: '随访骨代谢与饮食均衡' }
      ],
      visitPrep: [
        { id: 'vp-b1', itemKind: 'question', content: 'FVC 占预计值从 68.5% 降至 64.2%，是否需要加做睡眠血氧监测或转诊呼吸康复门诊？', sourceRef: '2026-11-02 肺功能复评', selectedForExport: true, addedOn: '2026-11-05', answered: false },
        { id: 'vp-b2', itemKind: 'question', content: '骨骺闭合评估后，是否可咨询上海同济医院 NCT05090891（INCB000928）临床试验入排标准？', sourceRef: '临床研究模块收藏', selectedForExport: true, addedOn: '2026-11-10', answered: false }
      ],
      feelings: [
        { id: 'feel-b1', kind: 'feel', notedOn: '2026-10-15', topic: '担心暴发影响高一学习', body: '这次感冒引发左肩背痛了一周，很怕留下新的骨桥以后抬不起手写字，但妈妈一直陪着我练习呼吸放松。', author: '本人', private: true }
      ],
      reports: [
        {
          id: 'rep-b1',
          title: 'ACVR1 R206H 基因确诊与先天性大脚趾特征记录',
          kind: 'ACVR1基因检测报告',
          reportedOn: '2016-09-05',
          sourceState: '原件已登记',
          keyFinding: 'ACVR1 c.617G>A (p.R206H) 杂合错义突变，典型双足大脚趾畸形；严禁活检与肌注。',
          fullText: '【基因检测结果】ACVR1 外显子 6 c.617G>A (p.R206H) 杂合致病突变。\n【急救警示】确诊进行性骨化性纤维发育不良（FOP）。严禁深部组织活检、肌肉注射、异位骨手术切除及牙科下颌阻滞麻醉。'
        },
        {
          id: 'rep-b2',
          title: '2026-11 暴发后肩背 MRI 与肺功能复评报告',
          kind: '肺功能与专科随访小结',
          reportedOn: '2026-11-02',
          sourceState: '原件已登记',
          keyFinding: '左肩胛下软组织水肿较前消退，未见致密新骨桥；CAJIS 18/30，FVC 占预计值 64.2%，静息 SpO2 97%。',
          fullText: '【影像摘要】左肩胛下区软组织水肿信号较 10 月暴发高峰减退，暂未见致密异位骨桥形成。\n【肺功能摘要】限制性通气功能障碍，FVC 占预计值 64.2%，静息 SpO2 97%。建议持续温和腹式呼吸训练，秋冬季严防呼吸道感染。'
        }
      ],
      docs: [
        { id: 'doc-b1', name: 'ACVR1_R206H_儿科基因确诊.pdf', docType: '基因检测原件', docDate: '2016-09-05', state: '已核对' },
        { id: 'doc-b2', name: '20261102_肩背MRI与肺功能复评.pdf', docType: '影像与肺功能', docDate: '2026-11-02', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-b1', name: '上海同济医院（模拟示例）', dept: '骨科罕见病门诊 / 呼吸科', contact: 'NCT05090891 / NCT05394116 研究中心所在院区', ver: 1 }
      ],
      savedTrials: ['NCT05090891']
    }
  ]

  global.DEMO_DATA = {
    TODAY: '2026-11-25',
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SNAPSHOT_META: TRIAL_SNAPSHOT_META,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
