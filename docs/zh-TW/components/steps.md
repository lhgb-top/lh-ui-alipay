# Steps 步驟條

引導使用者按照流程完成任務的導覽列。步驟資料走 `items` prop（資料驅動，取代插槽
子元件）；連接線由 share 樣式偽元素繪製，末項由 `--line-last` 類隱藏。

> 橫向折行的行末項為等高估算（端上無 DOM 測量），豎向無折行。
> 圖示規則：自訂 icon > finish 勾（✓）> error 叉（✕）> 序號。

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">填寫基本資訊</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">上傳資質材料</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">等待人工審核</span></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: '第一步', description: '填写基本信息' },
      { title: '第二步', description: '上传资质材料' },
      { title: '第三步', description: '等待人工审核' },
      { title: '第四步', description: '完成开通' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| current | 目前步驟索引（0 起） | number | `0` |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| clickable | 步驟是否可點選導覽 | boolean | `false` |
| status | 整體覆蓋所有步驟的狀態（未傳時按 current 派生） | string（wait / process / finish / error） | — |
| items | 步驟資料（title / description / icon） | array | `[]` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 點選可導覽步驟（current 通路） | `{ value }` |
| onChange | 點選可導覽步驟 | `{ index }` |
