# 临床参考数据与试验快照说明（CLINICAL-DATA）

- **项目**：小石宝 FopPal · 进行性骨化性纤维发育不良工作台（Fibrodysplasia Ossificans Progressiva, FOP · 国家第一批罕见病目录 #28）
- **快照日期**：`2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本文档记录的指南索引、基因与临床指标口径及临床试验快照均来自公开渠道，尚未经骨科/遗传罕见病专科/呼吸与麻醉专科医师审校，所有数据均为「未核实」静态参考，一切以主治医生及官方登记页为准。

---

## 1. 权威医学规范与指南参考索引（公开目录）

| 机构 | 文件名称 | 版本 / 年份 | 原件获取状态 | 本台用途 |
|---|---|---|---|---|
| ICC (International Clinical Council on FOP) | The Medical Management of Fibrodysplasia Ossificans Progressiva: Current Treatment Considerations | 2022–2024 国际临床委员会修订版框架（Kaplan FS, Pignolo RJ, Shore EM 等） | 据公开指南框架整理 | `ACVR1 c.617G>A (R206H)` 分子机制、医疗操作绝对禁忌（禁活检/禁肌注/禁切骨/禁下颌阻滞麻醉）、急性 flare-up 激素干预原则与靶向药分类框架 |
| 国家卫生健康委员会 | 《罕见病诊疗指南》第 28 号：进行性骨化性纤维发育不良（Fibrodysplasia Ossificans Progressiva） | 2019 版公开目录（第一批罕见病目录 #28） | 据公开目录整理 | 国内 FOP 临床特征（双侧先天性踇趾外翻畸形 + 进行性异位骨化）、诊断避免有创活检原则及多学科随访框架 |
| IFOPA / 学术量表文献 | Cumulative Analogue Joint Involvement Scale (CAJIS) & FOP Physical Function Questionnaire (FOP-PFQ) | Kaplan FS 等发表的 CAJIS 0–30 分 15 区域评分标准 | 据公开文献摘要整理 | `CAJIS_SCORE`（15 个解剖关节区 0/1/2 计分）与 `FOP_PFS_SCORE` 身体功能评估结构 |
| FDA / EMA / Health Canada 公开审评摘要 | Palovarotene (Sohonos) Prescribing Information & Assessment Report | 2022–2023 公开监管批件摘要 | 据公开审评摘要整理 | RARγ 激动剂帕洛伐汀（Palovarotene）适用年龄（女 ≥8 岁、男 ≥10 岁）、维持/flare-up 给药结构及儿童骨骺早闭监测背景 |

> 说明：未取得完整授权原件的指南仅用于字段结构设计与术语命名对齐，不在工作台内引用具体处方条文、个体化剂量或推荐等级。

---

## 2. 专科病理机制与急救绝对禁忌基准

1. **分子遗传与信号通路机制**：
   - 约 97% 经典型 FOP 患者携带位于 2q24.1 的 **`ACVR1`（编码激活素 A 受体 I 型 / 骨形态发生蛋白 I 型受体 ALK2）杂合错义突变 `c.617G>A (p.Arg206His / R206H)`**（其余 ~3% 为 `ACVR1` 甘氨酸-丝氨酸富集区 GS domain 或激酶结构域的非经典突变，如 `p.Gly356Asp`、`p.Arg258Ser`、`p.Gly328Glu` 等）。
   - `R206H` 突变破坏了受体与抑制蛋白 FKBP12 的结合稳定度，导致 **BMP/Smad1/5/8 信号通路持续基底亢进**，并使突变受体对原本起拮抗作用的配体 **激活素 A（Activin A）** 产生异常激动反应，驱动骨骼肌、肌腱、韧带、筋膜及关节囊内的间充质干细胞经软骨内成骨（Endochondral Ossification）转化为成熟的**异位骨（Heterotopic Ossification, HO）**。
2. **急救与日常医疗操作五大绝对禁忌（红线）**：
   - **严禁深部软组织或骨肿块活检**：幼儿期头颈背部肿块极易被误诊为软组织肉瘤或纤维瘤病，切开或粗针活检会直接引爆暴发性异位骨化；
   - **严禁肌肉注射（IM）**：所有疫苗接种、退热止痛针及药物注射严禁采用臀大肌或三角肌肌注（须改用皮下注射或浅表细针静脉途径）；
   - **严禁手术切除异位骨或强行手术松解关节**：手术创伤必诱发比术前更广泛的复发性异位骨桥；
   - **严禁下牙槽神经阻滞局麻（Mandibular Block）与强行大张口撬颌**：牙科注射穿刺翼内肌/咬肌会立刻触发下颌与颅底骨性融合锁死（Trismus）；
   - **严禁普通暴力气管插管与关节被动暴力拉伸**：颈椎融合与下颌受限患者若需全麻，必须由经验麻醉团队采用**经鼻清醒纤维支气管镜引导插管**；日常康复仅限无痛主动活动，严禁被动掰动关节。

---

## 3. 4 组 8 项核心指标临床数据口径

| 分组 | 字段键 | 显示名称 | 常见单位 / 范围 | 数据来源 | 边界说明 |
|---|---|---|---|---|---|
| 急性发作炎症监测 | `CRP` | C反应蛋白 (CRP) | mg/L | 血清炎症标志物检验单 | 原样记录检验单数值，追踪软组织 flare-up 急性炎症波动，不自动下诊断 |
| 急性发作炎症监测 | `ESR` | 红细胞沉降率 / 血沉 (ESR) | mm/h | 血液学检验单 | 原样记录血沉值，与 `CRP` 协同反映 flare-up 活动与消退过程 |
| 骨形成与骨转换代谢 | `BAP` | 骨特异性碱性磷酸酶 (BAP) | μg/L | 骨代谢生化检验单 | 反映软骨内成骨与异位骨化成骨细胞活性，不自动预测新骨体积 |
| 骨形成与骨转换代谢 | `CTX_I` | I型胶原交联C端肽 (CTX-I) | ng/mL | 骨转换生化检验单 | 反映骨基质重塑与破骨/成骨转换动态平衡 |
| 关节强直与身体功能 | `CAJIS_SCORE` | 累积受累关节指数 (CAJIS) | 0–30 分 | 骨科/罕见病门诊 15 区域查体评分 | 评估颈椎、胸腰椎、下颌及双侧肩/肘/腕/髋/膝/踝 15 处（每处 0/1/2 分），原样记录医生查体分值 |
| 关节强直与身体功能 | `FOP_PFS_SCORE` | FOP 身体功能评分 (FOP-PFS) | 0–100 分 | FOP-PFQ 标准化身体功能问卷 | 记录穿衣、进食、行走、洗漱等日常生活活动受限分值 |
| 胸廓呼吸与发作自评 | `FVC_PRED_PCT` | 胸廓受限肺活量占预计值% (FVC%pred) | % | 呼吸科肺功能检查报告 | 监测肋椎关节骨化所致胸廓不全综合征（TIS）限制性通气受限程度 |
| 胸廓呼吸与发作自评 | `FLARE_SEVERITY_LEVEL` | 急性发作自评等级 (Flare-up Level) | 0–3 级（离散节点） | 患者/照护者发作期自评 | 0=静息无发作，1=轻度发紧微肿，2=中度红肿热痛受限，3=重度剧痛水肿高热（一图秀离散节点呈现） |

---

## 4. 临床试验快照实测报告（M4 · 2026-11-25）

### 4.1 抓取方法与产出物
- **抓取脚本**：[fetch-fop-trials-2026.mjs](file:///Users/qinxiaoqiang/Downloads/fop-workbench/scripts/fetch-fop-trials-2026.mjs)
- **数据源**：ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）
- **快照日期**：`2026-11-25`
- **检索式（5 组）**：`Fibrodysplasia Ossificans Progressiva`、`Myositis Ossificans Progressiva`、`Palovarotene FOP`、`Garetosmab FOP`、`ACVR1 Fibrodysplasia Ossificans Progressiva`
- **排除规则**：排除健康受试者专收（`healthyVolunteers === true` 且非 FOP 适应症，如 `NCT06081504` 健康志愿者 I 期药代研究）及非 FOP 肿瘤研究（如 `NCT05099003` 儿童弥漫性内生型脑桥胶质瘤 DIPG 研究）。
- **产出文件**：
  - [manifest.json](file:///Users/qinxiaoqiang/Downloads/fop-workbench/research/fop/manifest.json)（SHA-256 校验清单与统计元数据）
  - [trials.jsonl](file:///Users/qinxiaoqiang/Downloads/fop-workbench/research/fop/trials.jsonl)（19 条标准化 JSONL 记录）
  - [trials.sqlite](file:///Users/qinxiaoqiang/Downloads/fop-workbench/research/fop/trials.sqlite)（`trials` 表 19 行 + `source_statuses` 表 5 行，已通过 `node scripts/check-trial-snapshot.mjs .` 校验）
  - [SUMMARY.md](file:///Users/qinxiaoqiang/Downloads/fop-workbench/research/fop/SUMMARY.md)（统计汇总）
  - [trials-snapshot.json](file:///Users/qinxiaoqiang/Downloads/fop-workbench/research/trials-snapshot.json)（前端/后端直接读取的离线聚合包）

### 4.2 实测统计数据（共 19 条有效 FOP 研究）
- **检索式召回**：
  - `Fibrodysplasia Ossificans Progressiva`：20 条
  - `Myositis Ossificans Progressiva`：20 条
  - `Palovarotene FOP`：8 条
  - `Garetosmab FOP`：2 条
  - `ACVR1 Fibrodysplasia Ossificans Progressiva`：7 条
  - 合并去重后 21 条 → 过滤排除 2 条（1 条健康志愿者专收、1 条脑胶质瘤 DIPG） → **有效入库 19 条**。
- **状态分布**：活动状态 8 条（`RECRUITING` 4 条、`ACTIVE_NOT_RECRUITING` 3 条、`NOT_YET_RECRUITING` 1 条） + 核心已完成标志性 FOP 试验/自然病程队列 11 条（`COMPLETED` 11 条）。
- **研究类型**：干预性（`INTERVENTIONAL`）12 条 / 观察性（`OBSERVATIONAL`）7 条。
- **临床分期（可跨多期）**：`NA` 7 条 / `PHASE2` 6 条 / `PHASE3` 5 条 / `PHASE1` 2 条。
- **通路/靶点/手段标签（关键词粗标）**：
  - `低剂量全身CT异位骨体积/CAJIS关节评分评估`：8 条
  - `RARγ激动剂(帕洛伐汀Palovarotene)`：6 条（含 MOVE III 期 `NCT03312634`、扩展回访 `NCT02279095`、`NCT02979769`、上市后安全研究 `NCT06647368` 等）
  - `ACVR1/ALK2激酶抑制剂(Fidrisertib/Zilurgisertib/Saracatinib等)`：5 条（含 Incyte 的 Zilurgisertib / INCB000928 II 期 `NCT05090891`、Ipsen 的 Fidrisertib / IPN60130 II 期 FALKON `NCT05039515`、STOPFOP Saracatinib II 期 `NCT04307953`、Regeneron BLU-782 `NCT03858075` 等）
  - `抗Activin A单抗(Garetosmab/REGN2477等)`：4 条（含 Regeneron 的 LUMINA-1 II 期 `NCT03188666` 与 OPTIMA III 期 `NCT05394116` 等）
  - `BMP/Smad信号通路与异位骨化监测`：5 条
- **中国大陆/香港研究中心（2 条）**：
  1. **[NCT05090891](https://clinicaltrials.gov/study/NCT05090891)**（`RECRUITING` · Phase 2）：评估选择性 ACVR1 抑制剂 **INCB000928（Zilurgisertib）** 在 FOP 患者中的疗效、安全性与耐受性 —— 中国研究中心包括**首都医科大学附属北京儿童医院（Beijing Children's Hospital）**、**同济大学附属同济医院（Shanghai Tongji Hospital）**、**上海交通大学医学院附属上海儿童医学中心（Shanghai Children's Medical Center）**；
  2. **[NCT05394116](https://clinicaltrials.gov/study/NCT05394116)**（`ACTIVE_NOT_RECRUITING` · Phase 3 OPTIMA）：评估抗 Activin A 单抗 **Garetosmab (REGN2477)** 静脉给药在成人 FOP 患者中的安全性与减少新增异位骨化疗效 —— 中国研究中心包括**同济大学附属同济医院（Shanghai Tongji Hospital）** 与**香港玛丽医院（Queen Mary Hospital, Hong Kong）**。

### 4.3 刷新与核实策略
- 本快照为离线静态快照，前端与设置页固定显示 `快照日期：2026-11-25 · 未核实`。
- 如需更新，可再次运行 `node scripts/fetch-fop-trials-2026.mjs` 并执行 `node scripts/check-trial-snapshot.mjs .` 校验一致性；拉取成功不等于医学核实，所有入排条件与招募状态仍须以官方登记页及研究医生确认为准。
