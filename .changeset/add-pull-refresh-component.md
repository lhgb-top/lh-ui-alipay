---
'@lh-ui/alipay': minor
---

新增 `lh-pull-refresh` 下拉刷新组件（新组件族批次 1，wxapp 结构翻译 +
平台降级）：

- **形态**：本端 scroll-view **无 refresher**，降级为「受控刷新容器」
  （平台差异登记）：使用方在页面级 `onPullDownRefresh` 中置 model-value=true，
  组件渲染 loading 头部；拉完置 false 经 success 短暂提示（500ms）后复位
- **Slots**：default（内容）+ head（自定义头部，loading/success 态渲染）
- 文案走语言包 pullRefresh.*（十语言包已同步）；aria-busy 无障碍
- demo 页（页面级 onPullDownRefresh 驱动）与 docs 页同步登记；单测覆盖
  视图状态映射 + success 时序 + properties 默认值
