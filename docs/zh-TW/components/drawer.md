# Drawer 抽屜

遮罩式側邊 / 全邊抽屜。捲動穿透用 `catchtouchmove` 攔截。

> 圈焦（focus-trap）為 DOM 語意，端上無意義：`shouldDrawerTrapFocus` 契約保留但忽略。
> `size` 未設定時按 direction 走 share 預設寬度 / 高度。

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">抽屜標題</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">右側抽屜內容區</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-button onClick="open">打开抽屉</lh-button>

<lh-drawer visible="{{visible}}" title="抽屉标题" direction="right" onClose="onClose">
  <view>内容区</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| title | 標題 | string | — |
| direction | 方向（right / left / top / bottom） | string | `right` |
| size | 面板尺寸（width / height，數值補 px；未設定按 direction 走 share 兜底 30%） | number / string | `30%` |
| mask-closable | 點選遮罩關閉 | boolean | `false` |
| show-close | 顯示右上角關閉按鈕 | boolean | `true` |
| lock-scroll | 鎖捲動（catchtouchmove） | boolean | `true` |
| close-on-esc | ESC 關閉（端上忽略） | boolean | `true` |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 內容區 |
| footer | 底部操作區 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClose | 關閉 | `{ reason }`（maskClick / close） |
