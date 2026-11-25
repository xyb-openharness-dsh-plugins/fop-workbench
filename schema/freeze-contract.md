# Schema 冻结契约（小石宝 FopPal · 进行性骨化性纤维发育不良工作台）

- 冻结日期：2026-11-25
- 初始迁移文件：`schema/0001_initial.sql`
- `0001_initial.sql` SHA-256：`5576d527b21a41a03cbbf1cbb6fef97bb3436c1ff148669960249e7cd764757b`

## 冻结红线
1. 严禁修改已落库的 `0001_initial.sql`；后续变更一律新增 `0002_*.sql` 迁移文件。
2. 全库 0 判读类列、0 分级/分期推算列、0 入选资格列；ACVR1 (ALK2) R206H 基因检测与异位骨化（HO）影像描述仅存病历原话照录字段。
3. 私密字段 `is_private` 在看板摘要、复诊导出、AI 对话上下文三出口通过 `filterPublicRecords()` 强制过滤。
