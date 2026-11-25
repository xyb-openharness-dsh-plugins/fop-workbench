/* 36 号 · 疾病概要（进行性骨化性纤维发育不良 FOP · 小石宝 FopPal · 罕见病 #28）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '进行性骨化性纤维发育不良（Fibrodysplasia Ossificans Progressiva, FOP · ICD-10: M61.1 · 中国第一批罕见病目录 #28）',
  brand: '小石宝 FopPal',
  updated: '2026-11-25',
  disclaimer: '本概要基于国际 FOP 临床共识与公开医学资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '进行性骨化性纤维发育不良（FOP，俗称“石人症”）是一种极罕见的常染色体显性遗传结缔组织疾病，以先天性双足大脚趾短缩外翻畸形和出生后进行性、累积性的骨骼肌/韧带/筋膜异位骨化（Heterotopic Ossification, HO）为特征。',
      points: [
        'ACVR1 (ALK2) 基因突变致 BMP 通路亢进：约 97% 经典型患者携带 ACVR1 c.617G>A (p.R206H) 杂合激活突变，导致激活素 A（Activin A）异常激活 BMP/Smad 信号通路，促使软组织在炎性发作后转化为成熟异位骨。',
        '急救绝对禁忌（核心生命安全红线）：任何肌肉创伤、深部组织活检、肌肉注射（IM）、手术切除异位骨、暴力被动拉伸或牙科下颌阻滞麻醉，均可能诱发灾难性急性炎性暴发（flare-up）并加速不可逆异位骨化。',
        '全程累积受累与呼吸监测：异位骨化常按轴向由颈背向四肢、由近端向远端进展，长期需重点关注累积受累关节指数（CAJIS）、身体功能（FOP-PFS）及胸廓受限引发的限制性肺活量下降（FVC%）。'
      ],
      sources: [
        {
          org: 'International Clinical Council on FOP (ICC)',
          doc: 'The Medical Management of Fibrodysplasia Ossificans Progressiva: Current Treatment Considerations',
          version: 'ICC 国际临床管理共识',
          original: false,
          secondaryUrl: 'https://www.iccfop.org/dvlp/wp-content/uploads/2024/03/ICC-FOP-Treatment-Guidelines.pdf',
          note: '国际 FOP 临床委员会公开诊疗与急救禁忌指南入口'
        },
        {
          org: 'National Organization for Rare Disorders (NORD)',
          doc: 'Fibrodysplasia Ossificans Progressiva (FOP) Disease Overview',
          version: '罕见病公开百科',
          original: false,
          secondaryUrl: 'https://rarediseases.org/rare-diseases/fibrodysplasia-ossificans-progressiva/',
          note: 'FOP 遗传机制、大脚趾特征与急救禁忌患者科普'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台严格对照国际 FOP 临床共识与公开权威文献整理客观记录字段，明确标注来源与原件状态；所有影像解读、急性暴发处置与药物调整均归罕见病/骨科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['ICC (International Clinical Council on FOP)', 'FOP Medical Management Guidelines', '2022–2024 国际共识', { url: 'https://www.iccfop.org/fop-treatment-guidelines/', kind: 'hub', text: '官方指南入口 ↗', note: '覆盖急性暴发 24–48h 激素原则、疫苗皮下接种、牙科与气道管理及绝对禁忌清单' }, '对齐急救禁忌卡、急性暴发日志字段与防创伤核对条目'],
          ['IFOPA / 全球自然史研究', 'CAJIS（0–30）与 FOP-PFS 功能评估规范', '公开量表口径', { url: 'https://www.ifopa.org/what_is_fop', kind: 'hub', text: '官方协会入口 ↗', note: '国际 FOP 协会公开随访评估与患者照护资源' }, '明确 4 组 8 项监测指标中的 CAJIS、FOP-PFS 与 FVC% 随访字段'],
          ['国家卫健委', '《第一批罕见病目录》（第 28 号）及罕见病诊疗指南', '2018–2019 公开口径', { nolink: true, text: '公开目录口径已核', note: '中国第一批罕见病目录第 28 号：进行性骨化性纤维发育不良' }, '对齐中文病名、ACVR1 基因确诊原话与本土随访记录结构'],
          ['ClinicalTrials.gov', 'API v2 离线快照（19 条真实 FOP 试验）', '2026-11-25', { url: 'https://clinicaltrials.gov/search?cond=Fibrodysplasia+Ossificans+Progressiva', kind: 'hub', text: '官方检索入口 ↗', note: '含 2 条中国北京/上海/香港研究中心试验，仅作离线粗筛对账' }, '展示研究三要素与 35 号粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'International Clinical Council on FOP (ICC)',
          doc: 'ICC FOP Medical Management Guidelines',
          version: '官方入口',
          entry: true,
          url: 'https://www.iccfop.org/fop-treatment-guidelines/',
          note: '国际 FOP 临床委员会指南入口'
        },
        {
          org: 'International FOP Association (IFOPA)',
          doc: 'FOP Patient & Caregiver Resources',
          version: '官方入口',
          entry: true,
          url: 'https://www.ifopa.org/what_is_fop',
          note: '国际 FOP 患者组织公开指南与急救卡资源'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.iccfop.org/fop-treatment-guidelines/',
        rationale: '严格按照 ICC 国际临床管理共识顺序，依次呈现创伤预防与急救禁忌、急性暴发短程糖皮质激素控制、疾病修饰靶向药物（RARγ 激动剂帕罗伐汀等）及呼吸/辅具支持，不作个体排序推荐。'
      },
      intro: 'FOP 尚无根治手段，临床管理以“严防创伤与医源性损伤”为第一原则，辅以急性炎性暴发早期对症控制、获批疾病修饰药物随访及长期心肺与居家功能维护。',
      points: [
        '第一防线——创伤预防与急救禁忌：严禁肌肉注射、深部活检、手术切除异位骨、牙科下颌阻滞麻醉与暴力康复拉伸；疫苗接种须与医生核对皮下途径；全麻插管需由熟悉困难气道的麻醉科经鼻纤支镜评估。',
        '急性炎性暴发（Flare-up）早期管理：当大关节、躯干或下颌区域出现红肿热痛或疑似软组织暴发时，临床常在起病 24 小时内由专科医师评估是否启动短程口服糖皮质激素（如泼尼松 2mg/kg/d × 4 天）联合 NSAIDs 支持。',
        '疾病修饰药物与安全监测：选择性 RARγ 激动剂帕罗伐汀（Palovarotene）已在部分国家/地区获批用于特定年龄以上 FOP 患者以减少新发异位骨体积，用药期需密切追踪骨代谢指标（BAP、CTX-I）、皮肤黏膜干燥及青少年骨骺闭合安全。',
        '4 组 8 项核心监测：炎性活动（CRP、ESR）、骨形成与骨吸收（BAP、CTX_I）、关节与功能（CAJIS_SCORE、FOP_PFS_SCORE）以及胸廓肺活量与急性发作自评（FVC_PRED_PCT、FLARE_SEVERITY_LEVEL 离散节点）。以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体治疗方案、急性暴发处置与随访调整需要问你的医生。'
      ],
      sources: [
        {
          org: 'International Clinical Council on FOP (ICC)',
          doc: 'Current Treatment Considerations in FOP',
          version: '2022–2024',
          original: false,
          url: 'https://www.iccfop.org/fop-treatment-guidelines/',
          secondaryUrl: 'https://www.iccfop.org/fop-treatment-guidelines/',
          note: '防创伤原则、急性暴发激素窗口、帕罗伐汀与多学科支持管理'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与长期随访照护',
      intro: '近年 FOP 新药研发围绕 ACVR1 (ALK2) 信号通路全面展开：抗激活素 A 单抗（如 Garetosmab）、高选择性口服 ALK2 激酶抑制剂（如 Zilurgisertib / INCB000928、Fidrisertib、Saracatinib）及全身低剂量 CT 异位骨体积定量评估正快速推进，部分国际多中心研究已在中国北京、上海、香港设点。',
      points: [
        '多靶点新药进入 II/III 期临床：围绕抑制 Activin A 与阻断突变型 ALK2 激酶活性的在研药物，旨在进一步降低年均新发异位骨体积与急性暴发频次，并提升青少年骨骼未成熟期的安全性。',
        '胸廓肺活量与居家无障碍照护：胸壁异位骨化可导致胸廓受限与限制性通气障碍，建议规律记录肺活量占预计值百分比（FVC%）、静息血氧及温和腹式呼吸训练，居家配备防滑垫、长柄抓物夹等辅具。',
        '本台临床试验检索采用「研究目的 / 给药方式 / 用药方案与关键入排」三要素展示，并严格执行健康人群/预防性疫苗红线排除（直接判定「硬性条件不满足」pct: 0）。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Fibrodysplasia Ossificans Progressiva (FOP) Studies Snapshot (19 Studies)',
          version: 'API v2',
          entry: true,
          url: 'https://clinicaltrials.gov/search?cond=Fibrodysplasia+Ossificans+Progressiva',
          note: '公开试验检索入口，具体入组资格以研究中心现场核实为准'
        }
      ]
    }
  ]
};
