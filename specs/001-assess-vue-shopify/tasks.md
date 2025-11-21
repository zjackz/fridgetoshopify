# Tasks: Vue 电商页面迁移至 Shopify Dawn 可行性评估

**输入**：`/specs/001-assess-vue-shopify/` 内的 plan/spec/research/data-model/contracts  
**前置**：plan.md、spec.md 已完成  
**语言合规**：代码、注释、提交记录、任务描述、交付文档均需中文呈现，英文术语需附中文注解。

> 任务按用户故事分组，确保每个故事可独立交付。若存在跨故事依赖，需说明原因。

## 任务格式

`- [ ] T### [P?] [US#] 描述（含文件路径）`

## 阶段 1：基础环境

- [X] T001 确认规格/计划的最新版本，记录澄清点于 specs/001-assess-vue-shopify/spec.md 与 plan.md
- [X] T002 [P] 归档需求素材路径清单（files/requirements_*.txt、files/web、files/theme_export__enventorbeauty-myshopify-com-dawn__21NOV2025-1255am）到 specs/001-assess-vue-shopify/quickstart.md

## 阶段 2：通用基础能力

- [X] T010 建立 Vue/React 模块初始清单（页面、组件、交互）于 specs/001-assess-vue-shopify/mapping.md
- [X] T011 [P] 建立 Dawn Section/Block 能力清单（assets/layout/sections/snippets）于 specs/001-assess-vue-shopify/mapping.md
- [X] T012 [P] 提取品牌与素材要求（色板、字体、视频/图片占比、动效）于 specs/001-assess-vue-shopify/brand-gap.md

## 阶段 3：User Story 1 (P1) 🎯

- **目标**：产出 Vue/React 模块与 Dawn 模板的映射与品牌差距结论，覆盖核心转化链路。
- **独立验证**：映射表中 100% 核心模块分类完毕并附理由；品牌/交互差距列表完整且指向可落地方案。

### Tests / Evidence

- [X] T101 [P][US1] 复核映射表覆盖率与分类合理性，标备注释于 specs/001-assess-vue-shopify/mapping.md

### Implementation

- [X] T102 [US1] 完成 Vue/React → Dawn 模块映射表（含“直接复用/需改造/需自定义”与理由）于 specs/001-assess-vue-shopify/mapping.md
- [X] T103 [P][US1] 记录 Dawn 不支持的交互与推荐方案（自定义 Section/App/降级）于 specs/001-assess-vue-shopify/mapping.md
- [X] T104 [P][US1] 编写品牌与视觉差距列表（色彩、字体、图像比例、动效需求及所需新素材）于 specs/001-assess-vue-shopify/brand-gap.md

### Observability / Docs

- [X] T105 [US1] 在 specs/001-assess-vue-shopify/quickstart.md 补充审阅映射/差距的手动验证步骤

## 阶段 4：User Story 2 (P2)

- **目标**：输出风险与分阶段迁移路线（含人天级估算和依赖），覆盖未发布上传测试再发布的执行路径。
- **独立验证**：风险清单含严重度/影响/规避方案；路线含里程碑与估算，阻塞项清零或有替代。

### Tests / Evidence

- [X] T201 [P][US2] 审核风险登记表的严重度与缓解措施完整性，标注审阅结论于 specs/001-assess-vue-shopify/risk-route.md

### Implementation

- [X] T202 [US2] 汇总风险与依赖清单（第三方 App、素材缺口、Shopify 限制、性能/移动端风险）于 specs/001-assess-vue-shopify/risk-route.md
- [X] T203 [P][US2] 拟定分阶段迁移路线（评估结论、设计适配、Dawn 定制 PoC、未发布主题上传测试、正式发布），附人天/误差估计于 specs/001-assess-vue-shopify/risk-route.md
- [X] T204 [P][US2] 列出执行所需的配置与资产前置（Shopify Payments/快捷支付、视频托管、字体/色板、图片压缩策略）于 specs/001-assess-vue-shopify/risk-route.md

### Observability / Docs

- [X] T205 [US2] 回写计划与规格中的关键结论/依赖编号（spec.md、plan.md），确保成功指标与风险编号可追踪

## 阶段 5：收尾与跨故事事项

- [X] T901 整理所有产出（mapping.md、brand-gap.md、risk-route.md、quickstart.md）的一致性与语言合规性
- [X] T902 [P] 更新 AGENTS.md / 相关上下文（.specify/scripts/bash/update-agent-context.sh codex）以反映最新文档
- [X] T903 输出发布前检查单（未发布主题上传测试、利益相关方评审）于 specs/001-assess-vue-shopify/quickstart.md

## 执行顺序提示 / 依赖

- 完成阶段 1–2 后再启动各用户故事。US1 → US2 为主线路；US1 完成后 US2 方可最终定稿。
- 并行示例：T011 与 T012 可并行；US1 内的 T103 与 T104 可并行；US2 内 T203、T204 可并行。

## Implementation strategy / MVP

- MVP 聚焦 US1：先完成映射表与品牌/交互差距，确保核心链路可落地，再进入风险与路线输出。增量交付，先文档结论，再细化路线与发布检查。
