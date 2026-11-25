# 小石宝 FopPal · 进行性骨化性纤维发育不良（FOP · 罕见病 #28）工作台

> **声明**：本工作台为本机优先的个人病程整理工具（当前 **0 患者访谈 / 0 临床审核**），内置 A/B 两份虚构合成示例档案；**本机整理，解读归医生**——不做诊断、不推算分期、不推荐处方用药。

---

## 疾病概要

### 1. 定义
进行性骨化性纤维发育不良（Fibrodysplasia Ossificans Progressiva, **FOP**，ICD-10: M61.1，中国《第一批罕见病目录》第 28 号）是一种极罕见的常染色体显性遗传结缔组织疾病。约 97% 经典型患者携带 `ACVR1 (ALK2) c.617G>A (p.R206H)` 杂合激活突变，导致 BMP/Smad 信号通路亢进，表现为先天性双足大脚趾短缩外翻畸形，以及出生后进行性、累积性的骨骼肌、韧带与筋膜异位骨化（Heterotopic Ossification, HO）。

### 2. 医学资料规范和指南情况
本工作台严格对照 **International Clinical Council on FOP (ICC)** 国际临床管理共识、**IFOPA** 患者照护口径与 **ClinicalTrials.gov API v2** 离线快照（2026-11-25 实采 19 条真实 FOP 试验，含 2 条中国北京/上海/香港站点）构建客观字段结构；所有基因变异、全身低剂量 CT（WBCT）与肺功能报告仅原话照录，绝不自动推算诊断或入组资格。

### 3. 目前治疗全景概要
- **急救绝对禁忌（第一防线）**：严禁深部组织活检、肌肉注射（IM）、手术切除异位骨、暴力被动拉伸与牙科下颌阻滞麻醉（任何肌肉创伤均可能诱发灾难性急性炎性暴发 flare-up）。
- **急性暴发与疾病修饰治疗**：大关节/躯干/下颌急性暴发强调 24 小时内由专科医师评估短程口服糖皮质激素（如泼尼松 2mg/kg/d × 4 天）；获批选择性 RARγ 激动剂帕罗伐汀（Palovarotene）维持期需同步追踪骨代谢与皮肤黏膜/骨骺安全。
- **4 组 8 项核心指标**：炎性活动（`CRP`、`ESR`）、骨代谢（`BAP`、`CTX_I`）、关节与功能（`CAJIS_SCORE`、`FOP_PFS_SCORE`）、胸廓肺活量与急性发作自评（`FVC_PRED_PCT`、`FLARE_SEVERITY_LEVEL` 0–3 级离散节点）。

### 4. 发展趋势
国际多中心新药研究正聚焦抗激活素 A 单抗（Garetosmab，如 `NCT05394116`）与高选择性口服 ALK2 激酶抑制剂（Zilurgisertib / `INCB000928` `NCT05090891`、Fidrisertib `NCT05039515` 等），并重视限制性通气肺活量（`FVC%`）追踪、防跌倒改造与随身《FOP 急救禁忌卡》。本台临床研究模块采用三要素与 35 号粗筛，并硬性排除健康人群/预防性疫苗试验（`pct: 0`）。

---

## 二、核心特性与架构

- **视觉主题**：沉稳火山灰 / 熔岩琥珀主题（`#8c3b2b` / `#6b281c` / `#faf6f5`），保留 `UI-COMPAT` 家族基线对齐层。
- **9 大一级菜单 × 26 条叶子路由**：覆盖看板、4 组 8 项 194px 定高 3D 翻转指标卡、多指标一图秀（平滑曲线 + 顶部治疗泳道 + 离散节点 + 5 项回弹 + Pin）、ACVR1 基因与异位骨化影像、治疗历程（顶底 `add-treatment` + 专科 `<dialog>` 落库 SQLite）、急性暴发与防创伤专护、35 号临床研究粗筛、MinerU 文档解析闭环、复诊与私密三出口隔离。
- **双模拟档案 + 新建档案**：
  - 模拟档案 A：李先生（28 岁），`ACVR1 R206H(+)` 累积受累髋关节与颈椎，口服帕罗伐汀维持期随访；
  - 模拟档案 B：王女士（16 岁），慢性进行性脊柱与肩关节异位骨化，伴急性炎性暴发 flare-up 评估与肺活量监测。

---

## 三、界面截图墙（v0.1.0 · 10 张真实渲染截图）

| 01. 看板总览与急救绝对禁忌警示 | 02. 4 组 8 项 194px 3D 翻转指标卡 |
| :---: | :---: |
| ![看板总览](docs/shots/v0.1/01-dashboard-overview.png) | ![3D翻转指标卡](docs/shots/v0.1/02-metrics-cards-flip.png) |

| 03. 多指标病情一图秀（曲线 + 泳道 + 离散节点） | 04. 治疗历程与专科新增弹窗 |
| :---: | :---: |
| ![一图秀](docs/shots/v0.1/03-timeline-chart.png) | ![治疗弹窗](docs/shots/v0.1/04-treatment-dialog.png) |

| 05. ACVR1 基因与首诊特征原话 | 06. 急救绝对禁忌与防创伤核对 |
| :---: | :---: |
| ![ACVR1基因](docs/shots/v0.1/05-fop-genetics-acvr1.png) | ![防创伤核对](docs/shots/v0.1/06-care-trauma-guard.png) |

| 07. 临床研究三要素与 35 号粗筛 | 08. 资料库与报告原文 |
| :---: | :---: |
| ![临床试验匹配](docs/shots/v0.1/07-trials-match.png) | ![报告原文](docs/shots/v0.1/08-records-docs.png) |

| 09. 私密记录区（三出口严格隔离） | 10. 36 号疾病概要抽屉 |
| :---: | :---: |
| ![私密隔离区](docs/shots/v0.1/09-visits-private.png) | ![疾病概要](docs/shots/v0.1/10-disease-primer.png) |

---

## 四、开发与校验命令

```bash
npm run build         # 生成 lib/version.js、lib/client.js 并定点移植 public/
npm run check         # 语法 + CSS 类覆盖 + 契约 + 单元测试全量门禁
npm run audit         # 一致性合规审计
node scripts/probe-fop-m2.mjs           # M2/M3 26 路由浏览器真机探针
node scripts/probe-disease-primer.mjs   # 36 号疾病概要浏览器探针
node scripts/probe-page-view.mjs        # PageView 全页报告浏览器探针
node scripts/capture-shots.mjs          # 生成 10 张 2x 截图墙
```
