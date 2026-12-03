---
'@lh-ui/alipay': minor
---

新增 FloatingPanel 悬浮面板组件（新组件族批次 3）：fixed 底部吸附面板
（样式真源 share styles/floating-panel，高度由内联 style 承载吸附档位
px，`--dragging` 修饰关闭高度过渡实现跟手）。头部恒可拖
（catchTouchMove 阻断页面滚动），内容区按 `content-draggable` 门控
（dataset.zone 区分来源，bind 形保留原生滚动）；拖拽跟手走 share
`computeDragHeight`（含锚点区间钳制），松手 `resolveSnapIndex` 吸附
最近锚点。props 与六端契约对齐：anchors（数值 px 或 `'百分比'` 字符串，
空数组回退 share 默认 `[60, '40%']`）/ model-value / content-draggable /
safe-area-inset-bottom / disabled。事件：update:modelValue（保六端
事件名契约）+ change（detail { index }，AXML 可绑定的等价回写通道——
带冒号事件名无法在 AXML 驼峰绑定，端差异登记，使用方推荐绑定
onChange）/ heightChange（detail { height }，拖拽跟手 + 吸附）。
Slots：default（面板内容）+ header（默认渲染 `__handle` 把手条）。
视口高度取 `my.getSystemInfoSync().windowHeight`（回退 667）；
受控优先（model-value observer 即时重算高度与 aria）。附 demo 页
（miniapp/pages/floating-panel，四种形态互斥切换）+ docs 页 + 侧边栏
条目 + registry 三重登记 + 17 例测试。
