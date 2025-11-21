# Dawn 定制代码骨架

> 作用：在不直接修改导出的 Dawn 主题包情况下，集中存放自定义 Section/Snippet/配置草稿，便于上传为“未发布主题”进行预览测试。

## 目录结构

```text
workbench/dawn-custom/
├── src/
│   ├── sections/          # 自定义 Section（如 Before/After、容量可视化、倒计时条等）
│   ├── snippets/          # 复用片段（按钮、标签、倒计时组件等）
│   ├── assets/            # 开发期引用的图片/视频/GIF，占位静态资源
│   ├── templates/         # 页面/JSON 模板草稿（如自定义 landing/PDP 变体）
│   └── config/            # settings_schema 及 preset 草稿
└── README.md              # 本说明
```

## 使用建议

1) 在 `src/sections/` 与 `src/snippets/` 中先完成自定义 Liquid 草稿，不直接改动 `files/theme_export__*` 包。  
2) 需要的媒体占位放在 `src/assets/`，正式前应压缩为 WebP/MP4。  
3) 配置草稿（色板、字体、预设）放在 `src/config/`，便于合并到 Dawn settings。  
4) 验证通过后，将草稿合并进未发布主题包，再上传 Shopify 后台进行预览。  
5) 保留原始主题作为回滚备份，发布前完成 QA/性能/品牌审阅。
