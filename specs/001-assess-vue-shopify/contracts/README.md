# contracts - Vue 电商页面迁移至 Shopify Dawn 可行性评估

> 本阶段为可行性评估，无新增后端接口或 Shopify Functions 实施；合约文档用于声明潜在方案与依赖。

## 用户动作与拟合方案

- **映射/评估动作**：审阅 Vue/React 模块与 Dawn Section，输出复用/改造/自定义结论。  
  - **接口/实现**：纯文档，无外部 API。

- **Bundle 升级开关**：若进入实施阶段，推荐方案：  
  - **选项 A（首选，可扩展）**：使用 Shopify Functions / Checkout Extensibility + 变体/Line Item Properties 写入自定义属性，前端 Section 只负责收集选择。  
  - **选项 B（快速）**：第三方 Bundle App 提供 widget 嵌入。  
  - **接口约定**：待启动实施阶段时定义，当前不实现。

- **倒计时/信任条**：  
  - **选项 A**：自定义 Section，纯前端计时，无后端依赖。  
  - **选项 B**：第三方倒计时 App 嵌入。  
  - **接口约定**：暂不创建。

- **Shoppable UGC/TikTok Feed**：  
  - **选项 A**：第三方 UGC/TikTok 插件提供嵌入脚本，需评估性能与合规。  
  - **选项 B**：静态 UGC 网格，手动配置图片/视频。  
  - **接口约定**：待选型后定义。

## 说明

- 当前不生成 OpenAPI/GraphQL Schema，因无后端调用需求。  
- 一旦进入实现阶段，需要针对选择的方案补充接口/配置契约，并记录性能与合规要求。
