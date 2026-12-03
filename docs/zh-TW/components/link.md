# Link 連結

語意色 + 底線形態的文字連結（Ant Design Mini / TDesign 均提供）。

> 端上適配：無 a 標籤導覽語意，點選統一走 click 事件交業務層；hover 底線形態
> 端上不生效（無懸停語意），always / none 形態經 logic 層內嵌 style 落到 text 節點。

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">預設連結</div>
    <div class="lh-link lh-link--primary">主要連結</div>
    <div class="lh-link lh-link--success">成功連結</div>
    <div class="lh-link lh-link--warning">警告連結</div>
    <div class="lh-link lh-link--danger">危險連結</div>
    <div class="lh-link lh-link--info">資訊連結</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">常駐底線</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">無底線</div>
    <div class="lh-link lh-link--primary lh-link--disabled">停用連結</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">查看详情</lh-link>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 語意型別（default / primary / success / warning / danger / info） | string | `default` |
| underline | 底線形態（always / hover / none；hover 端上渲染為無） | string | `hover` |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 點選（停用時不觸發） | `{}` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 連結文案 |
| prefix / suffix | 前後綴圖示區 |
