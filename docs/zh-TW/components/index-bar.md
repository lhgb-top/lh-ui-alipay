# IndexBar 索引欄

通訊錄式索引欄：右側字母索引 + 分組錨點定位。scroll-spy 啟用換算
（`resolveActiveIndex`）與觸控換算（`hitIndexBar`）全部消費
`@lh-ui/share/lib/core/index-bar/logic` 純邏輯。本端捲動載體是元件
自渲染的 scroll-view（`scroll-into-view` 錨點定位 + `onScroll` 驅動
scroll-spy；錨點度量走 createSelectorQuery 元件作用域）。

> **平台差異（登記）**：本端事件駝峰（onScroll / onSelect / onTap）、
> 錨點定位統一 scroll-into-view、錨點度量走 createSelectorQuery
> （元件作用域）；web 三端為 DOM scrollTo；wxapp 見其文件。

## 基礎用法

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## 自訂高亮色

```xml
<lh-index-bar index-list="{{['甲', '乙', '丙']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="甲"><lh-index-bar-item>甲一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="乙"><lh-index-bar-item>乙一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="丙"><lh-index-bar-item>丙一</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| index-list | 索引項陣列（未傳預設 A-Z 26 項；空陣列渲染無側欄） | `string[] \| null` | A-Z |
| sticky | 錨點分組頭吸頂（登記：本端保持 CSS 口徑） | `boolean` | `true` |
| sticky-offset-top | 吸頂偏移 px（導覽列佔位用） | `number` | `0` |
| highlight-color | 啟用索引高亮色（未傳取 indexBar.highlightColor 令牌） | `string` | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| select | 點選 / 觸控側欄索引項 | `{ index: string }` |

## Slots

| 插槽 | 說明 | 載荷 |
| --- | --- | --- |
| default | 分組內容（lh-index-bar-group / lh-index-bar-item 對） | — |
| item | 自訂索引項渲染 | `index` |

## LhIndexBarGroup Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| index | 分組索引鍵（與 indexList 項對齊，必填） | `string` | — |

## LhIndexBarItem Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| disabled | 停用（降低對比度） | `boolean` | `false` |

## 無障礙

根節點 `aria-role="navigation"` + `aria-label="索引欄"`。
