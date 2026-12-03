---
'@lh-ui/alipay': minor
---

新增 CircleProgress 进度环组件（新组件族批次 2）：canvas 2d 形态——
`<canvas type="2d">` 画布（宽高 = size px）经 SelectorQuery node 通路取上下文
（链路对齐本仓 lh-chart），ready 与 props 变化时调 share core 的
`drawCircleTrack` + `drawCircleArc` 重绘（几何 / 角度换算与 web 端同源，
DPR 物理像素对齐）；文字用绝对定位 view 覆盖（class `lh-circle-progress__text`）。
props 与六端契约对齐：model-value（0-100 自动钳制）/ size / stroke-width /
color（单色或渐变色组）/ track-color / clockwise / start-angle / show-text /
linecap / label；纯受控、无事件。canvas 取色限制与 lh-progress circle 形态
同款登记（strokeStyle 不解析 `var(--lh-*)`，未传色走与亮色令牌同源的兜底常量，
暗色弧色需显式传 color）；format 为函数属性，端上不支持，占位声明恒为 null。
附 demo 页（miniapp/pages/circle-progress）+ docs 页 + 侧边栏条目 +
registry 三重登记 + 18 例测试。
