# 开发实施计划（DEV-PLAN）

- **项目**：小石宝 FopPal · 进行性骨化性纤维发育不良工作台（`@xyb-community/fop-workbench` · 罕见病 #28）
- **日期**：`2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本计划按 M0–M6 阶段拆分交付物、文件边界与验收门禁。

---

## 1. 里程碑与分工矩阵

| 里程碑 | 目标与交付物 | 负责角色 | 文件边界 | 验收门禁 |
|---|---|---|---|---|
| **M0–M1 规格与临床研究文档** | 补全 10 份本病种原创文档（`SPEC`、`DEV-REQUIREMENTS`、`DEV-REQUIREMENTS-2026-11-25`、`DIFF-MATRIX`、`PATIENT-FLOW`、`SCENARIOS`、`USER-RESEARCH`、`INTERACTION-DESIGN`、`CLINICAL-DATA`、`DEV-PLAN`），注明 0 患者访谈/0 临床审核，突出 `ACVR1 (ALK2) c.617G>A (R206H)` 突变、异位骨化（HO）、急救绝对禁忌及 4 组 8 项指标对齐，零他病种残留 | `fop-analyst` | `docs/*.md` | `check-conformance.mjs` 文档项全绿；全局 grep 无他病种残留词 |
| **M4 临床试验快照库** | 编写 `scripts/fetch-fop-trials-2026.mjs`，从 ClinicalTrials.gov API v2 抓取真实 FOP 研究，产出 `research/fop/` 四件套（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）与 `research/trials-snapshot.json`（实测 **19 条**，含 2 条中国北京/上海/香港站点） | `fop-analyst` | `scripts/fetch-fop-trials-2026.mjs`, `research/fop/*`, `research/trials-snapshot.json` | `node scripts/check-trial-snapshot.mjs .` 返回 `PASS` |
| **M2 原型基线（v0.1）** | 交付可交互 `prototypes/v0.1/`：沉稳火山灰 / 熔岩琥珀主题（`#8c3b2b` / `#6b281c` / `#faf6f5`）、9 大一级菜单、26 条叶子路由、A/B 双档案（A 李先生 28岁 `ACVR1 R206H(+)` 口服帕罗伐汀维持期随访、B 王女士 16岁 慢性进行性脊柱与肩关节异位骨化伴 flare-up 与肺活量监测）+新建档案、急救绝对禁忌置顶警示、4 组 8 项 194px 3D 翻转卡（`CRP`, `ESR`, `BAP`, `CTX_I`, `CAJIS_SCORE`, `FOP_PFS_SCORE`, `FVC_PRED_PCT`, `FLARE_SEVERITY_LEVEL`）与一图秀、顶/底 `add-treatment` + `<dialog>`、35 号四段临床试验匹配、唯一源 `primer-data.js` | `fop-builder` | `prototypes/v0.1/*` | `probe-fop-m2.mjs`、`probe-disease-primer.mjs`、`probe-page-view.mjs`、`check-css-classes.mjs` |
| **M3 生产装配与后端契约** | 将原型同步提升至 `public/`（全局名 `window.FOP_APP` 与 `[foppal]`），完善 `dsh/index.js`（API + UI 静态路由）、`src/client.js`（原生直挂 `conversation`）、`lib/trial-match.js`（三态匹配纯函数）及 `README.md` 四段疾病概要与 10 张截图墙 | `fop-builder` | `public/*`, `dsh/*`, `lib/*`, `src/*`, `README.md` | `check-ui-parity.mjs`、`check-trial-chain.mjs`、`check-trial-matching.mjs`、`check-agent-pane-contract.mjs` |
| **M5 测试与全量门禁** | 编写 `test/*.test.mjs` 覆盖档案 CRUD、8 项指标归一化、三态试验匹配（健康人群/非 FOP 肿瘤排除 `pct: 0` 与 `<2` 守卫）、私密感受三出口零泄漏、API 路由与 UI 静态服务 | `fop-builder` / `fop-auditor` | `test/*.test.mjs` | `npm run check` + `npm run audit` 全绿 |
| **M6 视觉截图、打包与独立审计** | 运行 `capture-shots.mjs` 生成 10 张 `docs/shots/v0.1/` 截图，`npm pack` 打出 `xyb-community-fop-workbench-0.1.0.tgz`，由 `fop-auditor` 完成独立只读验收 | `fop-builder` / `fop-auditor` | `docs/shots/v0.1/*`, `*.tgz` | 三套探针全过、截图实看无缺陷、0 他病种残留 |

---

## 2. 关键风险与缓解措施

1. **医源性创伤禁忌漏警示风险**：FOP 与绝大多数外科/肿瘤病种完全相反——深部活检、肌肉注射、手术切骨、下牙槽神经阻滞局麻均属于会诱发灾难性异位骨化的绝对禁忌。
   - **缓解**：在总览看板、档案与基因关节、创伤预防与急救专护、复诊病历摘要四大核心出口置顶展示「FOP 急救与医疗操作绝对禁忌红线」，严禁出现任何推荐活检或手术切骨的误导文案。
2. **试验匹配误导与非 FOP 肿瘤（DIPG）混入风险**：公开数据库中检索 `ACVR1` 易混入儿童弥漫性内生型脑桥胶质瘤（DIPG）或健康志愿者药代试验。
   - **缓解**：在 `fetch-fop-trials-2026.mjs` 抓取层与 `trial-match.js` 匹配层双重硬性排除健康受试者专收及非 FOP 肿瘤研究（`pct: 0`）；药物靶点单列展示不进分母，可对照项 `< 2` 不输出百分数，固定展示「不是入组资格」与快照日期 `2026-11-25`。
3. **跨仓底本残留与私密泄漏风险**：多仓并行开发易出现他病种词残留。
   - **缓解**：私密感受区在导出、打印与 AI 草稿三出口强制隔离并由单测与浏览器探针双重校验；全仓新建文档与代码均以 `check-derivative-leftovers.mjs` 与跨病种禁用词表做硬门禁扫描，确保零命中。
