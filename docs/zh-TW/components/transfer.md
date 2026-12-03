# Transfer 穿梭框

雙面板勾選搬運：左面板（來源）與右面板（目標），兩側各帶搜尋框與全選，中間按鈕按勾選搬運。

> 端上登記：雙列列表走 scroll-view 縱向捲動；勾選框用原生 `<checkbox>`（整列
> onTap 觸發勾選）；半選態原生 checkbox 無 indeterminate，部分選取僅由計數文案
> 體現。鍵盤導覽端上無鍵盤事件，不實作。面板標題 / 空態文案預設走語言包，
> 可用 `left-title` / `right-title` 覆蓋。

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> 列表一</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="請輸入搜尋內容" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> 蘋果</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> 葡萄</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> 列表二</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> 香蕉</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> 芒果</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: '苹果' },
      { key: 2, label: '香蕉' },
      { key: 3, label: '葡萄', disabled: true },
      { key: 4, label: '芒果' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

`value` 傳陣列時受控（等價各端 modelValue），`input` 事件需外層回寫；
不傳 `value` 時走元件內部態。勾選僅是草稿，點選中間按鈕才搬運並觸發
`input` / `change`（`direction` 為 `left-to-right` / `right-to-left`）。

## 自訂面板標題與停用

```xml
<lh-transfer data="{{transferData}}" left-title="未选水果" right-title="已选水果"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 來源區（左側）鍵集合；傳陣列受控，否則內部態 | array | — |
| data | 全量資料（按 key 分配到左右兩側；item 可 disabled） | array | `[]` |
| left-title | 左面板標題（未傳遞取語言包） | string | 語言包 `transfer.sourceTitle` |
| right-title | 右面板標題（未傳遞取語言包） | string | 語言包 `transfer.targetTitle` |
| disabled | 是否停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 值同步（v-model 語義，受控模式需回寫 value） | `{ value }` |
| onChange | 搬運後觸發 | `{ value, direction }` |
