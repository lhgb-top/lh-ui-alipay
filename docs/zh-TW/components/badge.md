# Badge 徽標

出現在內容右上角的徽標：數字、圓點或文案。

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">訊息</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">封頂</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">圓點</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-badge value="12"><lh-button size="small">消息</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">封顶</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">圆点</lh-button></lh-badge>
<lh-badge content="新"><lh-button size="small">文案</lh-button></lh-badge>
```

## 語意色與隱藏

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

數值為 0 時預設隱藏，`show-zero` 放行；`hidden` 無條件隱藏。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 語意色（default / primary / success / warning / danger / info） | string | `danger` |
| value | 角標值（數字超 max 顯示 `max+`；字串原樣） | string / number | `''` |
| size | 尺寸（small / large；空串為預設） | string | — |
| max | 數字封頂值 | number | `99` |
| is-dot | 圓點形態 | boolean | `false` |
| hidden | 隱藏角標 | boolean | `false` |
| show-zero | 數值為 0 時是否展示 | boolean | `false` |
| content | 自訂文案（優先於 value） | string | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 被標記的內容 |
