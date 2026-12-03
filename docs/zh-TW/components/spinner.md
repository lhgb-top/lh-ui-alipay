# Spinner 旋轉圖形

輕量旋轉載入指示（loading 服務的內聯形態，Vant / TDesign 均提供獨立元件）。

> 端上適配：share 的 SVG 描邊環降級為 view + border 圓環（三邊 currentColor + 左邊透明 ≈ 72% 弧），
> 旋轉動畫沿用 share 的 `lh-spinner__circle` 類（`lh-spinner-rotate` 關鍵影格）；
> share styles 無尺寸修飾類，直徑走 `LH_SPINNER_SIZE_PX` 內聯樣式（mini=12 / small=14 / medium=20 / large=26 / x-large=40）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| size | 尺寸（mini / small / medium / large / x-large，未知值兜底 medium） | string | `medium` |
| color | 顏色（缺省走 currentColor 繼承） | string | — |

## Events

元件為純展示型，無輸出事件。
