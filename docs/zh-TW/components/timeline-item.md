# TimelineItem 時間線項目

獨立的時間線節點（圓點 + 時間戳 + 內容），與 lh-timeline 資料驅動容器配合或獨立拼裝。

> 端上適配：wxapp 的位置參數（side / isLast / mode）由容器經 parent relations
> 下發；支付寶端容器為 items 資料驅動單元件（無 relations 註冊面），本元件改為
> **獨立宣告式 props**。連接線與圓點由 share 樣式繪製（偽元素 + 類別名）。

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">建立訂單</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">支付成功</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">訂單關閉</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">支付成功</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">订单关闭</lh-timeline-item>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| timestamp | 時間戳文案 | string | `''` |
| type | 節點語義型別（primary / success / warning / danger；空 = 預設主色） | string | — |
| hollow | 空心節點 | boolean | `false` |
| side | 節點側別（left / right；alternate 模式由使用方計算） | string | `left` |
| mode | 容器模式（left / alternate；登記契約，類別名經 side 表達） | string | `left` |
| is-last | 末項（連接線由 --last 類隱藏） | boolean | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 節點內容 |
| dot | 自訂節點點 |
