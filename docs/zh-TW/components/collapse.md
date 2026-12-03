# Collapse 折疊面板

將內容區域摺疊 / 展開的平台常用元件（Ant Design Mini / Vant / TDesign 均提供）。

> 端上適配：share 的 Collapse + CollapseItem 雙元件（provide/inject）改為 **items 資料驅動**
> 單元件（同 lh-tabs 先例）；受控（`active-names` 由外層持有點選只發 change）/非受控雙模式。
> 展開動畫複用 share 的 `grid-template-rows 0fr/1fr`（`--active` 類別驅動，無 JS 測高）；
> Item 內容僅支援 `content` 純文字。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第一項</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">這是第一項的摺疊內容。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第二項（收起態）</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: '第一项', content: '这是折叠内容。' },
      { name: '2', title: '第二项', content: '点按展开。' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| active-names | 展開項（陣列或單值；傳入即受控，否則元件自持） | string / string[] | — |
| items | 面板項目（name / title / content / disabled） | array | `[]` |
| accordion | 手風琴模式（同時只展開一項） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 展開狀態變化 | `{ activeKeys, name, expanded }` |
