# InputNumber 計數器

僅允許輸入標準的數值，支援步進按鈕、邊界鉗制與精度收斂。

> value 受控：內建 `<input>` 的 onInput 回呼裡 setData 回顯並觸發 `input` 事件，
> 使用方需回寫 value 才能完全受控（與 lh-input 同款）。
> 端上無鍵盤上下鍵與滑鼠長按加速：步進只經 +/− 按鈕（`controls`）觸發；
> blur 時把越界值鉗回 [min, max]。輸入鍵盤為 `type="digit"`（帶小數點）。

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 邊界 / 步長 / 精度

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 目前值（null 表示空，受控） | number / null | `null` |
| min | 最小值 | number | `-Infinity` |
| max | 最大值 | number | `Infinity` |
| step | 步長 | number | `1` |
| precision | 數值精度（小數位） | number | — |
| size | 尺寸（small / medium / large） | string | 全域設定 / `medium` |
| disabled | 是否停用 | boolean | `false` |
| controls | 是否顯示 +/− 控制按鈕 | boolean | `true` |
| placeholder | 佔位文案 | string | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 值變化（v-model 通路） | `{ value }` |
| onChange | 值變化（blur 收斂 / 步進） | `{ value }` |
| onIncrease / onDecrease | 步進按鈕點按 | `{ value }` |
| onFocus / onBlur | 聚焦 / 失焦（blur 鉗回邊界） | `{ value }`（blur） |
