# quickstart - Vue 电商页面迁移至 Shopify Dawn 可行性评估

1) 打开规格与计划  
   - 阅读 `specs/001-assess-vue-shopify/spec.md`、`specs/001-assess-vue-shopify/plan.md`，确认范围、成功指标与宪章核对。

2) 审阅研究结论  
   - 查看 `specs/001-assess-vue-shopify/research.md`，了解 Dawn 对视频、滑动对比、容量动画、Bundle、倒计时、UGC Feed 的支持与建议方案。

3) 审阅模型与合约假设  
   - 阅读 `specs/001-assess-vue-shopify/data-model.md` 了解实体与映射关系。  
   - `specs/001-assess-vue-shopify/contracts/README.md` 说明当前无后台接口实现，仅声明潜在方案。

4) 跟踪风险与路线  
   - 查看 `specs/001-assess-vue-shopify/risk-route.md` 的风险表与路线（含未发布主题上传→发布）。  
   - 在计划与规格的功能需求/成功指标处核对风险与分阶段路线是否覆盖核心交互。

5) 需求素材路径清单  
   - 需求/品牌参考：`files/requirements_compact.txt`、`files/requirements_extracted.txt`、`files/requirements_wrapped.txt`  
   - 前端参考：`files/web`  
   - Dawn 基线：`files/theme_export__enventorbeauty-myshopify-com-dawn__21NOV2025-1255am`  
   - 定制工作区：`workbench/dawn-custom/src/`，上传基线包：`workbench/dawn-custom/theme/`

6) 环境与合规说明  
   - 本阶段无代码运行需求。若后续需要构建/预览前端或 Dawn 自定义，需按宪章使用 Compose dev 环境；任何宿主机直接运行需记录理由与批准人。

7) 完成度验证  
   - 核查 `mapping.md` / `brand-gap.md` / `risk-route.md` 是否覆盖核心页面与交互。  
   - 确认上述文档与需求一致；若发现空缺或新风险，返回规格或规划更新后再进入实施。

8) 发布前检查单（未发布主题 → 发布）
   - 将 workbench/dawn-custom/theme/ 打包上传为未发布主题并预览核心页面（首页/集合/PDP/购物车入口）。  
   - 按 risk-route.md 检查高风险项（性能、App 合规、媒体体积）。  
   - 完成品牌/交互审阅与利益相关方确认，保留原主题作为回滚。
