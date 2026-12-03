# InputTag 標籤輸入

標籤行 + 內嵌輸入框的標籤輸入（TDesign / Vant 均提供）。

> 端上適配：enter 走軟鍵盤完成鍵（onConfirm），comma / space 走輸入值尾字元判定
> （MP 無按鍵事件）；鍵盤導覽 / backspace 刪尾標籤不接入。wxapp 的
> update:model-value 事件端上以 change 承載（連字號 + 冒號無法在 AXML 綁定）。

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">國風</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">水墨</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="輸入後按完成鍵" readonly />
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="输入后按完成键"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 目前標籤（受控：非空時同步回鏡像） | string[] | `[]` |
| trigger | 提交觸發鍵（enter / comma / space） | string | `enter` |
| placeholder | 佔位符 | string | `''` |
| max | 標籤上限（非正數不限制） | number | `0` |
| allow-duplicate | 允許重複標籤 | boolean | `false` |
| readonly | 唯讀（不渲染輸入框與關閉按鈕） | boolean | `false` |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 標籤變化 | `{ value }` |
| onAdd | 新增標籤 | `{ tag }` |
| onRemove | 刪除標籤 | `{ tag }` |
