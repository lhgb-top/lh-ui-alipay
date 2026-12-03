# FloatingPanel 悬浮面板

悬浮面板：fixed 底部吸附面板，头部（或开启时的内容区）-touch 拖拽
跟手，松手吸附最近锚点档位。锚点几何（百分比换算 / 升序去重 / 高度
钳制 / 最近锚点吸附）真源在 share core/floating-panel，视图层 fixed
形态与 BEM 类来自 share styles/floating-panel。

> **平台差异（登记）**：`update:modelValue` 带冒号 + 驼峰，AXML 无法以
> `on` + 驼峰形绑定（本仓既有登记，见 lh-autocomplete / lh-color-picker
> 头注释）；组件层仍 `triggerEvent('update:modelValue')` 保证六端事件名
> 契约，并同时抛 `change`（`detail: { index }`）作为 AXML 可绑定的
> 等价回写通道——**本端使用方推荐绑定 `onChange`**。视口高度取
> `my.getSystemInfoSync().windowHeight`（非小程序环境回退 667，
> 仅影响百分比锚点换算基准）。`anchors` 传空数组（默认）时回退
> share 默认锚点 `[60, '40%']`。

## 基础用法

受控用法：`model-value` 绑定当前档位下标，`onChange` 回写：

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>面板内容（default 插槽）</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // 空数组 = 未设置 → 回退默认锚点 [60, '40%']
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## 自定义锚点

锚点为数值 px 或 `'百分比'` 字符串（按视口高度换算），内部自动升序
去重：

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## 拖拽与高度事件

- `heightChange`（`detail: { height }`）：拖拽跟手与松手吸附的高度变化；
- `change`（`detail: { index }`）：松手吸附后档位变化；
- `update:modelValue`：与 `change` 同时抛出的受控回写（AXML 不可绑定，
  见上方平台差异登记）。

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## 头部插槽

`header` 插槽默认渲染把手条（`__handle`），可自定义：

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">拖我</view>
  <view>面板内容</view>
</lh-floating-panel>
```

## 内容区拖拽与安全区

`content-draggable=false` 时仅头部可拖（内容区保留原生滚动）；
`safe-area-inset-bottom=false` 关闭底部安全区留白：

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## 禁用

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## 无障碍

根节点 `aria-role="region"` + `aria-label`；可达名称走 share
`getFloatingPanelAria` 兜底语义（「悬浮面板 第 i / N 档」）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| anchors | 吸附高度数组（数值 px 或 `'百分比'`；空数组回退 `[60, '40%']`） | `(number \| string)[]` | `[]` |
| model-value | 当前吸附档位下标（受控） | `number` | `0` |
| content-draggable | 内容区可拖拽（false 时仅头部拖拽） | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全区留白 | `boolean` | `true` |
| disabled | 禁用拖拽 | `boolean` | `false` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 受控回写（AXML 不可绑定，登记差异；与 change 同时机抛出） | `{ index: number }` |
| change | 松手吸附后档位变化（推荐绑定） | `{ index: number }` |
| heightChange | 面板高度变化（拖拽跟手 + 吸附） | `{ height: number }` |

## Slots

| 插槽名 | 说明 | 默认内容 |
| --- | --- | --- |
| default | 面板内容 | 无 |
| header | 头部拖拽区 | `__handle` 把手条 |
