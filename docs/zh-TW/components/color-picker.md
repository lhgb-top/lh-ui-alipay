# ColorPicker 顏色選擇器

觸發器 + 面板（飽和度板 / 色相 / 透明度滑桿 / 預設色 / hex-rgb 輸入）的顏色選擇器
（Ant Design Mini / TDesign 均提供）。

> 端上適配：面板在元件樹內以內聯 fixed style 定位（無 root-portal）+ SelectorQuery
> 度量 + share popper 純數學（AGENTS 五.8 浮層口徑），測量失敗收起面板；拖曳走
> touch 三事件 + 度量快取換算（wxapp / uniapp MP 分支同構）；飽和度板背景為當前
> 色相的 hsl 純色（雙層漸層 share styles 無此規則，端上不私自補視覺，留 share 側
> 統一補）；鍵盤微調不接入（MP 無鍵盤事件）。wxapp 的 update:model-value 事件端上
> 以 change 承載（連字符 + 冒號無法在 AXML 繫結）。

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前顏色（hex / rgb 字串，空字串為未選） | string | `''` |
| format | 輸出格式（hex / rgb） | string | `hex` |
| show-alpha | 透明度滑桿 | boolean | `false` |
| predefine | 預設色板（hex / rgb 字串陣列） | array | `[]` |
| size | 尺寸 | string | `medium` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| placeholder | 佔位符 | string | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 顏色變化（拖曳即時 / 輸入兩步 / 色塊直選） | `{ value }` |
| onClear | 清空 | `{}` |
| onVisibleChange | 面板顯隱 | `{ visible }` |
