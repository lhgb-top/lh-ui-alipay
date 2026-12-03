# InputNumber 数字输入框

仅允许输入标准的数字值，支持步进按钮、边界钳制与精度收敛。

> value 受控：内置 `<input>` 的 onInput 回调里 setData 回显并触发 `input` 事件，
> 使用方需回写 value 才能完全受控（与 lh-input 同款）。
> 端上无键盘上下键与鼠标长按加速：步进只经 +/− 按钮（`controls`）触发；
> blur 时把越界值钳回 [min, max]。输入键盘为 `type="digit"`（带小数点）。

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 边界 / 步长 / 精度

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前值（null 表示空，受控） | number / null | `null` |
| min | 最小值 | number | `-Infinity` |
| max | 最大值 | number | `Infinity` |
| step | 步长 | number | `1` |
| precision | 数值精度（小数位） | number | — |
| size | 尺寸（small / medium / large） | string | 全局配置 / `medium` |
| disabled | 是否禁用 | boolean | `false` |
| controls | 是否显示 +/− 控制按钮 | boolean | `true` |
| placeholder | 占位文案 | string | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 值变化（v-model 通路） | `{ value }` |
| onChange | 值变化（blur 收敛 / 步进） | `{ value }` |
| onIncrease / onDecrease | 步进按钮点按 | `{ value }` |
| onFocus / onBlur | 聚焦 / 失焦（blur 钳回边界） | `{ value }`（blur） |
