# Dawn 上传包（初版）

> 此目录包含可直接打包上传到 Shopify 后台的主题初稿，来源于既有 Dawn 导出，暂未做品牌定制。后续可将 `workbench/dawn-custom/src/` 中的自定义 Section/Snippet/配置合并到此处，再压缩上传为“未发布主题”预览。

## 打包上传步骤

1) 从仓库根目录执行：
   ```bash
   cd workbench/dawn-custom/theme
   zip -r ../dawn-custom-initial.zip .
   ```
2) 在 Shopify 后台上传 `dawn-custom-initial.zip` 作为未发布主题，预览确认。
3) 后续定制：将自定义 Section/Snippet/配置从 `workbench/dawn-custom/src/` 合并到本目录，对应修改完成后重新打包上传。
4) 发布前保留原主题作为回滚。

## 当前状态
- 纯原始 Dawn 导出（files/theme_export__enventorbeauty-myshopify-com-dawn__21NOV2025-1255am）的拷贝，未做视觉或交互改动。
- 适用于首轮上传验证/基线对比。
