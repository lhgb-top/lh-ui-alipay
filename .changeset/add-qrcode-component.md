---
'@lh-ui/alipay': minor
---

新增 Qrcode 二维码组件（新组件族批次 2 末件）：canvas 2d 形态——
`<canvas type="2d">` 画布（宽高 = size px）经 SelectorQuery node 通路取上下文
（链路对齐本仓 lh-chart / lh-circle-progress），ready 与 props 变化时调
share core 的 `encodeQrcode` → `drawQrcodeToCanvas` 重绘（UTF-8 字节模式 →
Reed-Solomon 纠错 → 掩码择优真源与 web 端同源，DPR 物理像素对齐）；单模块
像素边长 = size /（矩阵每边模块数 + 两侧静默区）。props 与六端契约对齐：
value / level / version / margin / color / bg-color / size / label；纯展示、
无事件。超容量文本（超出 v40-<level>）经组件层 try/catch 守卫降级空态
（告警 + 清屏，不崩页）；空 value 清空画布。canvas 取色限制同款登记
（fillStyle 不解析 `var(--lh-*)`，未传色走与亮色令牌同源的兜底常量，
暗色码需显式传 color）；mask 为 share 内部择优参数不暴露。附 demo 页
（miniapp/pages/qrcode）+ docs 页 + 侧边栏条目 + registry 三重登记 + 19 例测试。
