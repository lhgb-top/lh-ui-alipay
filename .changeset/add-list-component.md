---
'@lh-ui/alipay': minor
---

新增 `lh-list` 滚动列表组件（新组件族批次 1 收尾，wxapp 结构翻译）：

- **形态**：`scroll-view` 承载（`scroll-y` + `lower-threshold` +
  `onScrollToLower`），状态机与触底门消费 `@lh-ui/share/lib/core/list/logic`
- **底部三态**：loading（内嵌 `lh-spinner`）/ finished（「没有更多了」走语言包）/
  error（点击重试回写 `update:error` 并重发 `load`）
- **immediateCheck**：节点 ready 后以 SelectorQuery 量内容高度，不足一屏即
  触发 load；度量不可得时保守跳过
- **平台差异登记**：`empty-text` 与 empty 插槽因内容计数不可得在本端不生效；
  页面级滚动由使用方页面自行驱动（组件受控工作）
- 单测对齐 wxapp 端（视图状态映射 + 触底门 + properties 默认值）；
  demo 页与 docs 页同步登记
