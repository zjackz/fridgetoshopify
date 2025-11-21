# 映射与能力评估（Vue/React → Shopify Dawn）

## 目标与范围
- 覆盖核心页面：首页、集合页、PDP、购物车入口、品牌内容与信任模块。
- 输出每个模块的复用/改造/自定义结论，并注明理由、所需资产与实现思路。

## Vue/React 模块清单（源路径 files/web/src）
- 首页 HomePage.tsx：Hero 视频/海报、产品系列卡片、Before/After 痛点对比、USP/信任条、容量/优势模块、FAQ、CTA。
- PDP ProductPage.tsx：图集/视频、容量展示、卖点标签（静音/温控）、套餐/配件提示。
- 集合 CollectionsPage.tsx：系列列表、筛选卡片。
- 营销页：SciencePage.tsx（冷藏科学）、BundlesPage.tsx（礼包）、GalleryPage.tsx（UGC/灵感）、StoryPage.tsx（品牌故事）、SupportPage.tsx（支持与 FAQ）。
- 布局组件：Navbar/AnnouncementBar/Footer（全局导航、社交、信任文案）。

## Dawn Section/Block 能力盘点
- 原生可用：slideshow、video、image_banner、multicolumn、collapsible_content、collection_list、product_recommendations 等
- 需自定义或 App：Before/After 滑块、容量动画、Bundle 动态定价、倒计时条、Shoppable UGC/TikTok Feed

## 映射表
> 填写可直接复用、需小幅改造、需自定义/第三方的判定与理由。

| 页面/模块 | 业务目标 | 复用性 | Dawn 对应 Section/实现 | 所需改动/依赖 | 备注 |
|-----------|----------|--------|------------------------|---------------|------|
| Hero 视频 | 品牌沉浸 | 小改样式 | `video` / `video_with_text` | 替换素材、色板、排版；桌面优先自动播放 |  |
| Before/After 对比 | 痛点对比 | 自定义 | 自定义 Section 或 App | 滑块交互、自适应、占位图 |  |
| 容量可视化 | 降低退货 | 自定义 | 自定义 Section（帧动画/图集切换） | 轻量动画、懒加载、素材序列 |  |
| Bundle 开关 | 提升客单 | 自定义/第三方 | 自定义 Section + 变体/line item properties 或 Bundle App | 动态价格/视觉提示，需确认结账策略 |  |
| 倒计时/信任条 | 提升转化 | 自定义/第三方 | 轻量自定义 Section 或倒计时 App | 文案配置、时区/性能控制 |  |
| UGC/TikTok Feed | 社会证明 | 第三方/自定义 | 官方/第三方嵌入或静态网格 | 性能/合规审查、懒加载 |  |
| 快捷支付展示 | 降低流失 | 直接复用 | Dawn PDP/Cart 原生 | 配置 Shopify Payments，加速按钮启用 |  |
| 导航/底部 | 导流与信任 | 小改样式 | Dawn header/footer | 样式与社交链接替换 |  |
| FAQ/折叠 | 疑问消除 | 直接复用 | `collapsible_content` | 文案与排序配置 |  |

## 结论
- 直接复用：`video`、基础图文/集合/推荐类 Section。
- 需改造：Hero 样式、色板/字体、图像比例与排版。
- 需自定义/第三方：Before/After、容量动画、Bundle 开关与动态定价、倒计时条、UGC/TikTok Feed。

## Dawn 不支持交互与推荐方案
- Before/After：自定义 Section（Liquid + JS 滑块），提供触屏友好、懒加载。
- 容量可视化：多帧图片切换或轻量 Lottie；限制资源体积（单段 <2MB）。
- Bundle 开关：自定义 Section 收集选项，利用变体/line item properties 或 Bundle App 更新价格。
- 倒计时条：轻量自定义 Section，纯前端计时，避免重脚本。
- UGC/TikTok：首选静态网格或轻量嵌入，必要时懒加载第三方脚本并做合规审查。
