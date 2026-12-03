# Popconfirm 氣泡確認

輕量確認互動，避免 dialog 打斷操作流。操作按鈕複用 lh-button（share styles 只管 `__actions` 版面配置）。

> 端上適配：定位為 placement 預設 class（純 CSS）；hover 觸發與延遲忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">刪除</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">確定刪除這條記錄嗎？</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">再想想</button>
        <button class="lh-button lh-button--primary lh-button--small">刪除</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="确定删除这条记录吗？"
  confirm-text="删除"
  cancel-text="再想想"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">删除</lh-button>
</lh-popconfirm>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| type | 語氣型別（warning / info / danger / success） | string | `warning` |
| title | 標題 | string | — |
| confirm-text | 確認按鈕文案（未設定走 locale） | string | locale |
| cancel-text | 取消按鈕文案（未設定走 locale） | string | locale |
| confirm-button-type | 確認按鈕型別（primary / default …） | string | `primary` |
| placement | 位置 | string | `top` |
| trigger | 觸發方式（僅 click 端上有效） | string | `click` |
| disabled | 停用 | boolean | `false` |
| show-icon | 顯示語氣圖示 | boolean | `true` |
| popper-class | 浮層自訂 class | string | `''` |
| show-after | 顯示延遲 ms（端上簡化為立即生效，契約保留） | number | — |
| hide-after | 隱藏延遲 ms（端上簡化為立即生效，契約保留） | number | — |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onConfirm | 確認 | — |
| onCancel | 取消 | — |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onClose | 關閉 | `{ reason }` |
