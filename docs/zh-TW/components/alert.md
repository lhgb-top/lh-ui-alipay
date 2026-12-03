# Alert 警告提示

用於頁面中展示重要的提示資訊。語意圖示以 iconfont 字形渲染（小程式不支援 svg）。

> `visible` 為受控屬性：點選關閉按鈕只發 `close` 事件，是否隱藏由外層決定（與 dialog 同款受控語意）。

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">資訊提示的標題</div>
      <div class="lh-alert__description">這是描述文案</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">樸素樣式</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">可關閉</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-alert type="success" title="成功提示" description="描述文案" show-icon></lh-alert>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `true` |
| type | 語意型別（info / success / warning / danger） | string | `info` |
| title | 標題 | string | — |
| description | 副文案（也可用預設插槽） | string | — |
| closable | 是否可關閉 | boolean | `false` |
| show-icon | 是否顯示語意圖示 | boolean | `false` |
| plain | 是否淺色樸素樣式 | boolean | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 副文案（與 description prop 二選一） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClose | 關閉按鈕點按 | — |
