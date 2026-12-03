# Rate 評分

評分元件。星形 glyph 為 iconfont 字型節點，full / half / empty 三態由 share BEM
顏色類表達。

> value 受控：點按星形後觸發 `input` / `change` 事件，由外層回寫。
> 半星判定：allowHalf 時按落點相對星形元素中點的位置（createSelectorQuery 測量
> `.lh-rate__star` 節點矩形）決定整數或半星；測量失敗回退整星。
> texts[] 逐星文案端上不支援；分值文字走語言包「{n} 星」，可被 score-template 覆蓋。

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5 星</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 半星 + 分值文字

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 當前分值（受控） | number | `0` |
| max | 星數上限 | number | `5` |
| allow-half | 是否允許半星 | boolean | `false` |
| readonly | 是否唯讀 | boolean | `false` |
| disabled | 是否停用 | boolean | `false` |
| show-text | 是否顯示分值文字 | boolean | `false` |
| score-template | 分值文字模板（'{n} 星' 形態） | string | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 分值變化（v-model 通路） | `{ value }` |
| onChange | 分值變化 | `{ value }` |
