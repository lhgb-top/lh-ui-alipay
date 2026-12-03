# Search 搜尋

搜尋框：input 的搜尋語意殼（形狀 + 搜尋鍵 + 取消）。防抖觸發（視窗內多次
輸入合併為一次 `modelValue` 回寫）、類別名與清除顯隱全部消費
`@lh-ui/share/lib/core/search/logic` 純邏輯；輸入為原生 input
（`confirm-type="search"`，`onConfirm` 映射到 `search` 事件）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">請輸入關鍵詞</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以支付寶開發者工具預覽為準</p>

> **平台差異（登記）**：搜尋鍵由原生 input 的 `confirm-type="search"` +
> `onConfirm` 承接（web 三端為 Enter 鍵）；唯讀 / 停用態清除按鈕同樣不顯示
> （純函式派生一致）。自訂事件綁定走支付寶駝峰口徑（`bindInput` /
> `bindSearch` 等）。

## 基礎用法

```xml
<lh-search
  model-value="{{value}}"
  placeholder="请输入关键词"
  aria-label="搜索商品"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## 方角與取消按鈕

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="取消" bindCancel="onCancel" />
```

`cancel-text` 傳入非空串才渲染取消按鈕（點選觸發 `cancel` 事件）。

## 停用與唯讀

```xml
<lh-search model-value="固定词" disabled="{{true}}" />
<lh-search model-value="只读词" readonly="{{true}}" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 搜尋詞（受控） | `string` | `''` |
| placeholder | 佔位文案 | `string` | `''` |
| shape | 形狀 | `"round" \| "square"` | `'round'` |
| clearable | 有值時顯示清除按鈕 | `boolean` | `true` |
| disabled | 停用 | `boolean` | `false` |
| readonly | 唯讀（可聚焦不可輸入） | `boolean` | `false` |
| max-length | 最大輸入長度（0 = 不截斷） | `number` | `0` |
| cancel-text | 取消按鈕文案（不傳 / 空串 = 不渲染） | `string` | `''` |
| aria-label | 無障礙名稱（未傳取 placeholder / 值兜底） | `string` | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| input | 搜尋詞變化（防抖合併後回寫；v-model 路徑） | `{ value }` |
| search | 提交搜尋（原生 input confirm-type=search） | `{ value }` |
| cancel | 取消按鈕點選 | — |
| clear | 清除按鈕點選（清除後回寫空串） | — |
| focus | 聚焦 | — |
| blur | 失焦（失焦前 flush 防抖待發值） | — |

## 無障礙

根節點 `aria-role="searchbox"`，`aria-label` 未傳時按
`aria-label > placeholder > 值` 兜底；清除按鈕帶獨立 `aria-label="清除"`。
