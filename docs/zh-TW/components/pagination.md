# Pagination 分頁

當資料量過多時，使用分頁分解資料。頁碼區間（含省略號）與鉗制全部走 share core
純函式；條數切換用支付寶原生 `<picker mode="selector">` 承載。

> 受控 / 非受控雙模式：外層傳 `current` 即受控同步內部值，不傳則內部值驅動渲染。
> 跳頁輸入為「編輯草稿 + 失焦 / 確認一次性提交」，空串 / 非法數字不跳頁。
> 前後翻頁 / 頁碼按鈕為 view 自繪點選，邊界停用以點選攔截表達。

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">共 120 條</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## 完整功能

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size 建議由外層受控回寫
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| total | 資料總數 | number | `0` |
| page-size | 每頁條數 | number | `10` |
| current | 當前頁（1 起；不傳為非受控） | number | — |
| page-sizes | 每頁條數選項 | array | `[10, 20, 30, 40]` |
| show-total | 是否顯示總條數 | boolean | `false` |
| show-size-changer | 是否顯示每頁條數切換（picker） | boolean | `false` |
| show-jumper | 是否顯示跳頁輸入 | boolean | `false` |
| simple | 緊湊模式 | boolean | `false` |
| disabled | 是否停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 當前頁變化（v-model 通路） | `{ value }` |
| onChange | 當前頁變化 | `{ current }` |
| onSizeChange | 每頁條數變化 | `{ size }` |
