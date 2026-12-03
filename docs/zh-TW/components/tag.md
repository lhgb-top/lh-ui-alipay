# Tag 標籤

用於標記和選擇的標籤。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">標籤</span>
    <span class="lh-tag lh-tag--success">成功</span>
    <span class="lh-tag lh-tag--warning">警告</span>
    <span class="lh-tag lh-tag--danger">危險</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">圓角</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">描邊</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tag type="primary">标签</lh-tag>
<lh-tag type="success">成功</lh-tag>
<lh-tag type="warning">警告</lh-tag>
<lh-tag type="danger">危险</lh-tag>
```

## 可關閉

```xml
<lh-tag closable type="primary" onClose="onClose">可关闭</lh-tag>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 型別（default / primary / success / warning / danger / info） | string | `default` |
| size | 尺寸 | string | 全域設定或 `medium` |
| closable | 可關閉 | boolean | `false` |
| disabled | 停用（不觸發 close） | boolean | `false` |
| round | 圓角 | boolean | `false` |
| hit | 描邊形態 | boolean | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 標籤文案 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClose | 關閉按鈕點選 | — |
