# Slider 滑桿

在給定的數值區間內拖曳選擇數值，支援刻度、區間（雙滑桿）與停用。

> value 受控：拖曳過程觸發 `input` 事件，鬆手觸發 `change` 事件；使用方需回寫
> value 才能完全受控（與 lh-input 同款）。
> 端上無鍵盤與滑鼠：拖曳經 touch 事件，onTouchStart 快取軌道 boundingClientRect
> （createSelectorQuery），move 用快取算百分比。catchTouchMove 攔截頁面捲動。
> vertical 縱向態端上不支援。

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 區間模式

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 目前值（range 時為 [起點, 終點]；null 收斂到 min） | number / [number, number] | `null` |
| min | 最小值 | number | `0` |
| max | 最大值 | number | `100` |
| step | 步長 | number | `1` |
| disabled | 是否停用 | boolean | `false` |
| range | 是否區間模式（雙滑桿） | boolean | `false` |
| show-input | 是否在右側顯示目前值 | boolean | `false` |
| size | 尺寸（small / medium / large） | string | 全域設定 / `medium` |
| marks | 刻度（{ 數值: 文案 }） | object | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 拖曳過程值變化（v-model 通路） | `{ value }` |
| onChange | 鬆手確認值 | `{ value }` |
