# Image 圖片

圖片容器：裁切模式、Lazy 載入、失敗佔位與原生預覽。

> 端內差異：預覽走 `my.previewImage` 原生 API（plus 端的自繪縮放 Viewer 依賴
> teleport + document，小程式不可用，不交付）；裁切走 `<image mode>`。

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">alt 佔位</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="山水"
  fit="cover"
></lh-image>
```

```css
/* demo-img：元件尺寸由使用方給定 */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## 點選預覽與 Lazy 載入

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="山水"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="山水" lazy></lh-image>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| src | 圖片地址 | string | — |
| alt | 替代文本（無障礙名稱 + 載入失敗佔位文案） | string | — |
| fit | 裁切模式（contain / cover / fill / none / scale-down） | string | `cover` |
| preview | 是否可點選預覽（my.previewImage） | boolean | `false` |
| preview-src-list | 預覽圖列表（未傳時退化為 [src]） | string[] | `[]` |
| lazy | Lazy 載入（`<image>` 原生 lazy-load） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onError | 圖片載入失敗（元件已切換到 alt 佔位） | — |
| onClick | 圖片點選 | — |
