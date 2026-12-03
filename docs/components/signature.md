# Signature 签名

签名画布：`<canvas type="2d">` 承载 share core/signature 的纯绘制
（touch → `toSignaturePoint` 归一 → `drawSmoothSegment` 增量平滑，
收笔 `drawStroke` 补尾，undo 走快照 + `redrawSnapshot` 全量重绘）。
支持自定义笔色 / 线宽 / 背景色 / 辅助线 / 橡皮擦，空态占位与
aria 语义齐备。

> **平台差异（登记）**：小程序模板不支持 DOM 画布（share 面向 web 端的
> pointer 事件链路不可用），本端用 canvas 2d 消费同一份纯函数；canvas
> 取上下文链路对齐本仓 lh-chart / lh-circle-progress / lh-qrcode
> （`SelectorQuery.fields({ node: true })` + DPR 物理像素对齐）。
> **落点异步测量**：`onTouchStart` 经 `.fields({ rect: true })` 量画布
> page 坐标，测量完成前的 move 帧按兵不动（页面滚动后缓存失效，落点
> 重测）。**canvas 取色限制**：`strokeStyle` 不解析 `var(--lh-*)`，
> 未显式传 `pen-color` 时走与亮色令牌同源的兜底常量（暗色模式下 canvas
> 笔色不随 `.dark` 切换，需暗色笔请显式传 `pen-color`）。**导出差异**：
> web 端 `toDataURL` 同步返回 dataURL，小程序端 `Canvas.toDataURL`
> 由端能力实现（返回值形态以开发者工具实测为准 R3），组件层
> 「字符串直传 / Promise then」双路径兼容，统一经 `export` 事件回传
> url。**橡皮擦降级**：`eraser` 经组件层 `globalCompositeOperation =
> 'destination-out'` 擦除实现；share 快照只携带 points 不含笔迹模式，
> undo 重绘时按**当前 eraser** 统一合成模式，历史橡皮擦笔迹会被重绘
> 为普通墨色（需精确擦除语义请 `clear()` 后重签）。

## 基础用法

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

落笔触发 `start`（`detail: { x, y }` 为画布坐标），移动中触发
`signing`（同 detail），收笔触发 `end`。

## 方法

经 `selectComponent` 调用组件方法：

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // 撤销最后一笔
  },
  onClear() {
    this.selectComponent('#signature').clear() // 清空画布
  },
  onExport() {
    // type 默认 'image/png'；quality 为 0-1 压缩质量（jpeg 有效）
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

`toDataURL` 的结果经 `export` 事件回传（端差异登记见上方提示）：

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()` 用于查询当前是否无笔迹（快照口径 + `isCanvasBlank`
像素级兜底）。

## 辅助线与背景色

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

辅助线为位于画布偏下 2/3 处的水平虚线；背景色整块填充画布
（同时作为空态判定的底色）。

## 禁用与橡皮擦

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

禁用态根类叠加 `--disabled`（`pointer-events: none` + 灰化），
落笔无任何事件；橡皮擦态叠加 `--eraser` 并以擦除合成模式绘制。

## 无障碍

根节点 `aria-role="img"` + `aria-label`；空 / 非空两态语义由 logic 层
提供（「签名画布，请签名」/「签名画布，已签内容」），空态占位文案
走语言包通路（`signature.placeholder`，兜底「请签名」，share 补键后
自动生效）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| pen-color | 笔色（未传走 canvas 兜底常量） | `string` | `''` |
| line-width | 线宽 px | `number` | `3` |
| background-color | 背景色（未传画布透明） | `string` | `''` |
| disabled | 禁用绘制 | `boolean` | `false` |
| guideline | 辅助基准线 | `boolean` | `false` |
| height | 画布高度 px | `number` | `200` |
| eraser | 橡皮擦模式（擦除路径） | `boolean` | `false` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| start | 落笔 | `{ x: number, y: number }` |
| signing | 移动中（高频） | `{ x: number, y: number }` |
| end | 收笔（一笔入快照） | `{}` |
| export | `toDataURL` 结果回传（端差异） | `{ url: string, type: string }` |

## 方法

| 方法名 | 说明 | 参数 |
| --- | --- | --- |
| toDataURL | 导出画布为 dataURL，结果经 `export` 事件回传 | `(type?: string, quality?: number)` |
| clear | 清空画布（快照清零 + 基底重绘） | 无 |
| undo | 撤销最后一笔（快照出栈 + 全量重绘） | 无 |
| isEmpty | 是否无笔迹（返回 `boolean`） | 无 |

## Slots

无插槽（画布即全部视图）。
