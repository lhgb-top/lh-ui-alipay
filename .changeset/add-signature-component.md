---
'@lh-ui/alipay': minor
---

新增 Signature 签名组件（新组件族批次 3）：canvas 2d 形态——
`<canvas type="2d">` 画布（宽取节点测量、高取 props.height）经
SelectorQuery node 通路取上下文（链路对齐本仓 lh-chart /
lh-circle-progress / lh-qrcode，DPR 物理像素对齐），touch 事件经
share `toSignaturePoint` 归一为画布坐标后增量喂
`drawSmoothSegment`（二次贝塞尔平滑），收笔 `drawStroke` 整笔补尾；
undo 走快照（share `pushStroke` / `undoStroke` 不可变口径）+
`redrawSnapshot` 全量重绘。props 与六端契约对齐：pen-color /
line-width / background-color / disabled / guideline / height /
eraser。方法：`toDataURL(type?, quality?)`（端差异：web 端同步返回
dataURL，本端经 `export` 事件回传，「字符串 / Promise」双路径兼容）、
`clear()`、`undo()`、`isEmpty()`（快照口径 + share `isCanvasBlank`
像素级兜底）。事件：start / signing（detail {x, y}）/ end / export。
平台差异登记：落点异步测量画布 rect（测量完成前 move 按兵不动，
页面滚动后缓存失效每次落笔重测）；canvas 取色不解析 `var(--lh-*)`，
未传笔色走与亮色令牌同源的兜底常量（暗色需显式传 pen-color）；
橡皮擦经 `globalCompositeOperation = 'destination-out'` 实现，
share 快照不含笔迹模式，undo 重绘的历史橡皮擦笔迹降级为普通墨色。
附 demo 页（miniapp/pages/signature）+ docs 页 + 侧边栏条目 +
registry 三重登记 + 20 例测试。
