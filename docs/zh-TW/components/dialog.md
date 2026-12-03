# Dialog 對話框

頁面級遮罩彈窗。滾動穿透用 `catchtouchmove` 攔截（小程式無 DOM 解法）。

> 小程式無 ESC 鍵，`close-on-press-escape` 宣告保留（API 對齊）但在端上不生效。

<div class="sim-frame">
  <!-- mask 類別是 fixed 定位，模擬器內降級為局部絕對定位 -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">提示</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">確定刪除這條記錄嗎？</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">取消</button>
        <button class="lh-button lh-button--primary lh-button--small">確定</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-button type="primary" onClick="open">打开</lh-button>

<lh-dialog visible="{{visible}}" title="提示" onClose="onClose">
  <view>内容区</view>
  <view slot="footer">
    <lh-button onClick="onClose">取消</lh-button>
    <lh-button type="primary" onClick="onConfirm">确定</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示 | boolean | `false` |
| title | 標題 | string | — |
| width | 寬度（數值補 px） | number / string | — |
| top | 距頂偏移 | string | — |
| lock-scroll | 鎖定捲動（遮罩 catchtouchmove） | boolean | `true` |
| close-on-click-modal | 點遮罩關閉 | boolean | `true` |
| close-on-press-escape | ESC 關閉（端上忽略） | boolean | `true` |
| position | 位置（top / center / bottom） | string | `center` |
| z-index | 層級（未設定走全域設定 `getLhConfig().zIndex`） | number | 全域設定 |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 內容區 |
| footer | 操作區（按鈕列） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClose | 關閉 | `{ reason }`（modalClick / close） |
