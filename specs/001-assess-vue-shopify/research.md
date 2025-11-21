# research.md - Vue 电商页面迁移至 Shopify Dawn

## 结论总览

- 当前无开放的 NEEDS CLARIFICATION；研究聚焦 Dawn 能力与关键交互的可行性。

## 研究主题与决策

### 1) Dawn 首屏视频/大媒体承载
- **Decision**: Dawn 可通过 `"video"` 或 `"video_with_text"` Section 提供首屏视频背景，支持自动播放/静音循环，适合作为 Hero 视频。
- **Rationale**: Dawn 原生 Section 支持视频与海报占位，可在 Online Store 编辑器中配置，无需自定义代码即可承载品牌视频。
- **Alternatives considered**: 
  - 自定义 Section 嵌入 HTML5 `<video>`（增加维护成本）；
  - 外链播放器（加载慢，受第三方限制）。

### 2) Before/After 滑动对比组件
- **Decision**: Dawn 无原生滑动对比，需要自定义 Section 或使用第三方 App；推荐自定义 Section 以保持品牌一致性与性能可控。
- **Rationale**: 该交互为核心卖点展示，第三方 App 可能带来样式与性能负担；自定义 Section 可复用 Dawn 样式体系并控制资源大小。
- **Alternatives considered**:
  - 第三方 App（集成快但样式不可控、可能收费）；
  - 简化为双图对比（无滑块，体验降级）。

### 3) 容量可视化与小型动画
- **Decision**: Dawn 支持自定义 Section/Block 组合，可用简单帧动画或切换图片实现“容纳物品”展示；避免重度 Canvas/WebGL。
- **Rationale**: Shopify 前台对性能敏感，轻量图片切换或 Lottie 动画更安全，便于移动端。
- **Alternatives considered**:
  - 纯文本/图标说明（体验弱）；
  - 复杂 3D/Canvas 动画（性能与开发成本高）。

### 4) Bundle 升级开关与价格动态更新
- **Decision**: Dawn 可通过 Line item properties 与 Script/Shopify Functions（Checkout Extensibility）实现 Bundle 选择，但最小可行方案是自定义 Section + 变体/加购项组合；如不改结账，可用第三方 Bundle App。
- **Rationale**: 官方支持的 Checkout Extensibility 才能保证 Shopify 更新兼容性；若无后端扩展，推荐用变体或 cart 属性近似实现。
- **Alternatives considered**:
  - 第三方 Bundle App（实施快但费用与样式风险）；
  - 仅文案提示手动加购（体验降级）。

### 5) 倒计时/信任条与 Shoppable UGC Feed
- **Decision**: Dawn 无原生倒计时与社媒 Feed，需要自定义 Section 或 App。倒计时条适合轻量自定义 Section；TikTok/UGC Feed 可评估官方/第三方嵌入组件，注意加载权重。
- **Rationale**: 倒计时是高频促转化元素，可内置轻量实现；UGC Feed 常依赖第三方脚本，需权衡性能与合规。
- **Alternatives considered**:
  - 统一改为静态 UGC 网格（性能最佳但少互动）；
  - 采用全量 App 插件（快但可能侵入样式与性能）。

### 6) Express Checkout 与支付入口
- **Decision**: Dawn 原生支持 Apple Pay/Google Pay/PayPal 的加速按钮，只需在 Shopify Payments/backoffice 配置；无需额外开发。
- **Rationale**: Shopify 已提供首屏快捷支付按钮与结账流程，无需自定义前端。
- **Alternatives considered**:
  - 自研支付呼出（不可取，合规与安全风险高）。
