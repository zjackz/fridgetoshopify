# Implementation Plan: Vue 电商页面迁移至 Shopify Dawn 可行性评估

**Branch**: `[001-assess-vue-shopify]` | **Date**: 2025-11-21 | **Spec**: specs/001-assess-vue-shopify/spec.md  
**Input**: `/specs/001-assess-vue-shopify/spec.md`

## 摘要

- 目标：评估 React/Vue 电商前端（files/web）在 Shopify Dawn 主题上的可复用度，识别品牌/交互差距与风险，给出分阶段迁移路线。迁移需通过定制 Dawn 主题并以未发布版本上传测试后再发布。
- 方案：盘点现有页面/组件/交互，对照 Dawn Section/Block 能力建立映射；对 Dawn 不支持的交互（视频首屏、Before/After、容量可视化、Bundle 开关、倒计时、UGC Feed 等）提出自定义 Section 或第三方 App 的可行方案与人天级估算。
- 输出文档：映射与能力（mapping.md）、品牌差距（brand-gap.md）、风险与路线（risk-route.md，含 R1-R8 编号）、上传流程 quickstart。

## 技术背景

- **语言/版本**：React 19 + TypeScript + Vite 7（Tailwind CSS）；目标主题 Shopify Dawn（Liquid/JSON 模板）；评估输出为文档。
- **核心依赖**：Node/npm 工具链用于阅读/构建参考；Dawn 原生 Section/Block；潜在第三方 App（倒计时、Bundle、UGC/TikTok Feed）。
- **存储/消息**：无后端存储或消息改动，主要关注静态资源与主题配置。
- **测试策略**：人工审阅映射表、风险清单、路线估算；不执行自动化测试。
- **部署/目标平台**：Shopify 商店—Dawn 主题。计划仅交付评估文档；后续执行阶段需在未发布主题中定制并上传，再行发布。
- **性能&约束**：移动端优先，注意视频/大图体积、懒加载、Dawn 对脚本的限制；避免重 JS 动画影响 LCP/FID。

## 宪章核对（必须全部满足）

1. **P1 用户意图**：评估并给出映射/差距/路线；包含“需定制 Dawn 并上传发布”的路径说明。
2. **P2 独立价值**：规格含 2 个独立交付的故事（复用性结论、风险与路线）；文档可单独审阅。
3. **P3 合约先行**：无后端接口改动；合约以文档说明潜在自定义 Section/App 方案，记录在 contracts。
4. **P4 可验证证据**：成功指标覆盖模块分类率、零阻塞项、路线估算；通过研究/映射表/风险清单验证。
5. **P5 可观测性**：quickstart 覆盖审阅步骤；风险项需编号与严重度；Owner 指定。
6. **P6 中文交付**：所有文档中文撰写，必要术语保留原文附中文含义。
7. **P7 容器一致**：当前仅文档工作，无容器运行；若后续需构建/预览，需走 Compose dev 环境并记录理由。

## 项目结构

### 文档

```text
specs/[###-feature]/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md   # 由 /speckit.tasks 生成
```

### 代码骨架

> 选择适用结构（单体 / Web 前后端 / 移动），保留真实目录，删掉无关选项。

```text
src/
├── …
tests/
├── …
```

**结构决策**：本功能仅产出评估文档，无新增代码；参考资产位于 `files/web`（React+Vite）与 `files/theme_export__enventorbeauty-myshopify-com-dawn__21NOV2025-1255am`（Shopify Dawn 导出）。文档集中在 `specs/001-assess-vue-shopify/`，潜在合约说明置于 contracts。

## 复杂度追踪（仅在违反宪章时填写）

| 违反项 | 必要性说明 | 放弃更简单方案的原因 |
|--------|------------|----------------------|
|        |            |                      |
