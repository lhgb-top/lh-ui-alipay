# Switch 開關

自繪視圖形態（內建 `<switch>` 樣式難以跨端統一，故自繪與各端視覺一致）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## 帶文案 / 狀態

```xml
<lh-switch active-text="开" inactive-text="关"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| checked | 選取態（受控） | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| loading | 載入中（停用點選，展示旋轉圖示） | boolean | `false` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全域設定或 `medium` |
| active-text | 開啟文案 | string | — |
| inactive-text | 關閉文案 | string | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 切換 | `{ checked }` |
