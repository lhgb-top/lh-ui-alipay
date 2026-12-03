# Ellipsis 文本省略

文本省略：多列 CSS `line-clamp` 優先（列數由 `--lh-ellipsis-rows` CSS 變數驅動），
`position="middle"` 走 JS 截斷（`truncateMiddle`，全端一致）。服務展開 / 收起、
中段省略與自訂 action 場景（單行純省略仍用 Text 元件的 ellipsis）。

> **平台差異（登記）**：本端無平台特化——end 位置走 ACSS 支援的
> `-webkit-line-clamp`，middle 位置走 share core 的 `truncateMiddle` JS 截斷；
> 截斷與狀態換算全部複用 share core 純函式。

## 基礎用法

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## 受控展開

`expanded` 屬性傳入即受控；`change` 事件在每次 action 點選時觸發，
使用方可據此回寫 `expanded`：

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **事件綁定差異（登記）**：支付寶自訂元件事件綁定屬性為
> `onChange` / `onClickaction`（`on` + 駝峰事件名，而非微信的 `bind:change`）；
> 參數取 `e.detail.expanded`。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| content | 文本內容 | `string` | `''` |
| rows | 摺疊時可見列數（>= 1；非法值歸一為 1） | `number` | `1` |
| expandable | 渲染展開 / 收起 action | `boolean` | `false` |
| expanded | 展開態（受控；不傳則內部自管） | `boolean` | — |
| action-text | action 文案（未傳走 i18n ellipsis.expand / collapse） | `string` | `''` |
| position | 截斷位置：end 走 CSS line-clamp；middle 走單行 JS 截斷 | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | 無障礙標籤（未傳取內容前 40 字摘要） | `string` | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 展開態變化（每次 action 點選） | `{ expanded: boolean }` |
| clickaction | action 點選（與 change 同時觸發） | `{}` |

## 無障礙

action 為獨立 `text` 節點（`aria-role="button"`），`aria-expanded` 隨展開態同步；
根節點 `aria-role="text"` + `aria-label` 預設取內容前 40 字摘要。
