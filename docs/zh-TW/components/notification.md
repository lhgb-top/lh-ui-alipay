# Notification 通知

全域展示通知提醒訊息。本元件為 visible 驅動的**單條通知**（端上不做掛載點
服務），堆疊由外層渲染多個 lh-notification 實作。

> 顯隱受控：關閉按鈕 / 自動關閉到點（`duration`）只發 `close` 事件，是否真正
> 隱藏由外層決定（與 alert / dialog 同款受控口徑）。`duration=0` 不自動關。
> 位置容器 fixed 四角定位（share isTopPosition / isRightPosition 決定貼邊方向）。
> 無障礙角色：warning / danger → alert，info / success → status（支付寶朗讀
> 支援度以真機實測為準）。

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">系統通知</div>
        <div class="lh-notification__content">這是一條一般的提示訊息</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-button type="primary" data-type="info" onClick="open">普通通知</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: '系统通知',
    message: '这是一条普通的提示消息',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否顯示（受控） | boolean | `false` |
| type | 語意型別（info / success / warning / danger） | string | `info` |
| title | 標題 | string | — |
| message | 內容文案 | string | — |
| duration | 自動關閉毫秒數（0 不自動關） | number | `4500` |
| position | 彈出位置（top-left / top-right / bottom-left / bottom-right） | string | `top-right` |
| show-close | 是否顯示關閉按鈕 | boolean | `true` |
| stack | 堆疊佇列（非空陣列啟用多卡模式：同一容器渲染多條卡片，偏移走測量鏈；close / click 事件 detail 附帶 index） | array | `[]` |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClose | 關閉（關閉按鈕點按 / 自動關閉到點） | `{ reason }`（closeClick / timeout） |
| onClick | 點選卡片 | — |
