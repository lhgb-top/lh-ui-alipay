# Timeline 時間軸

視覺化地呈現時間流資訊。節點資料走 `items` prop（資料驅動，替代插槽子元件），
連接線與圓點由 share 樣式繪製；純展示元件，無事件。

> 自訂節點點（dot 插槽）端上不交付，統一為 share 樣式的圓點。
> 節點語義型別：primary / success / warning / danger；hollow 為空心節點。

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">提交申請</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">審核駁回：材料缺失</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">等待重新提交</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: '提交申请', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: '审核通过', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: '审核驳回：材料缺失', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: '等待重新提交', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| items | 節點資料（timestamp / content / type / hollow） | array | `[]` |
| mode | 版面配置模式（left 左側 / alternate 左右交替） | string | `left` |

## Events

無（純展示元件）。
