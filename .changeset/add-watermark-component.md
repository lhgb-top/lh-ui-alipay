---
'@lh-ui/alipay': minor
---

新增 `lh-watermark` 水印组件（新组件族批次 2 首件）：

- **能力**：文字水印（多行 `\n` 分隔）/ 图片水印（image 优先于 content）、
  `gap-x/gap-y` 平铺换算（gap-y 未传取 gap-x）、`rotate` 旋转、`opacity`
  不透明度、`z-index` 层级、`fullscreen` 全屏覆盖、`disabled` 关闭
- **平台差异（登记）**：本端统一 **CSS 网格平铺** 形态（同 uniapp /
  wxapp 口径，无 canvas tile），平铺位置换算走 share core 的
  `layoutWatermarkCells` 纯函数；容器尺寸经 createSelectorQuery 组件作用域
  度量（ready 与 props 变化时重算，上限 60 单元防极端尺寸性能问题）
- demo 页（app.json 登记）与 docs 页同步；单测 8 例
