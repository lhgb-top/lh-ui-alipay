# ImagePreview 图片预览

图片预览：**降级为原生 API 薄壳**——本端不自绘遮罩 / 图片层 / 手势区，
缩放与滑动免费获得自 `my.previewImage` 原生能力；组件本体只承载
default slot（触发器包裹位）+ `open` / `close` 方法，API 面与六端契约对齐。

> **平台差异（登记）**：web 三端自绘预览（portal + 手势），三小程序端
> 降级为原生 `previewImage` 薄壳（share core 同一份下标换算真源）。
> 支付宝 `my.previewImage` 的 `current` 参数是 **urls 下标（number）**
> 而非微信的 URL 字符串（本端 `open(index)` 的下标经 share
> `resolveImagePreviewIndex` 归一后直接传入）。`success` / `fail` 回调：
> success → 回写 `model-value` 并抛 `change` 事件；fail → 静默告警兜底
> （回调触发时机以支付宝开发者工具实测为准，R3）。`close()` 为端差异：
> 支付宝无关闭原生预览的编程接口，`close()` 只置 `model-value = -1`
> 并抛 `close` 事件。`show-index` / `show-close` / `close-on-press-overlay` /
> `swipe-duration` / `min-zoom` / `max-zoom` 为**占位属性**：为对齐六端
> API 面而声明，原生预览不消费，登记不生效。

## 基础用法

组件包裹触发器（default slot），方法驱动唤起原生预览：

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">预览图片</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## 指定起始下标

`open(index)` 的下标经 share `resolveImagePreviewIndex` 归一：
`loop=true`（默认）时越界下标按总数取模回绕（含负数），`loop=false`
时钳制到首 / 末张：

```ts
this.selectComponent('#preview').open(2) // 从第 3 张打开
this.selectComponent('#preview').open(4) // 3 张图：loop 回绕到下标 1，非 loop 钳制到末张
```

## 关闭

```ts
this.selectComponent('#preview').close()
```

端差异：支付宝无原生关闭 API，`close()` 只回写受控态（`model-value = -1`）
并抛 `close` 事件，登记见组件头注释。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| images | 图片地址列表 | `string[]` | `[]` |
| model-value | 当前下标（受控；-1 = 关闭） | `number` | `-1` |
| loop | 循环翻页 | `boolean` | `true` |
| show-index | 展示下标指示（占位，原生预览不消费） | `boolean` | `true` |
| swipe-duration | 滑动动画时长 ms（占位，原生预览不消费） | `number` | `300` |
| close-on-press-overlay | 点击遮罩关闭（占位，原生预览不消费） | `boolean` | `true` |
| show-close | 展示关闭按钮（占位，原生预览不消费） | `boolean` | `true` |
| min-zoom | 双指缩放下限（占位，原生预览自管缩放） | `number` | `1` |
| max-zoom | 双指缩放上限（占位，原生预览自管缩放） | `number` | `3` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| change | 原生预览唤起成功时触发（open 成功路径） | `{ index: number }` |
| close | `close()` 调用时触发 | `{}` |

## 方法

通过 `selectComponent` 拿到组件实例后调用：

| 方法名 | 说明 | 参数 |
| --- | --- | --- |
| open | 唤起原生预览，下标归一（默认 0；loop 回绕 / 非循环钳制）后调 `my.previewImage`，成功回写 `model-value` 并抛 `change` | `index?: number` |
| close | 关闭（端差异：无原生关闭 API，置 `model-value = -1` 并抛 `close`） | — |

## 插槽

| 插槽名 | 说明 |
| --- | --- |
| default | 触发器包裹位（点击逻辑由使用方绑定，组件不拦截） |
