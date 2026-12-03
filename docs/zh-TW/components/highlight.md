# Highlight 文本高亮

文本高亮：按關鍵詞把內容切成普通文本與命中段交替的 `segments`（logic 層預算，
AXML 無法呼叫函式），命中段為帶 `lh-highlight__mark` 類別名的 `text` 節點，
普通段為純 `text` 節點。支援多關鍵詞、大小寫歸一 / 敏感、內容截斷與
自訂命中樣式（與 web 三端 `<mark>` 視覺零分叉）。

> **平台差異（登記）**：本端無平台特化——切分 / 類別名 / 無障礙標籤全部複用
> share core 的 `splitByKeywords` / `getHighlightClassNames` / `getHighlightAria`
> 純函式；命中段由 `text` 段循環渲染（web 三端用 `<mark>`）。

## 基礎用法

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## 多關鍵詞

`keywords` 支援陣列形態；同位置多關鍵詞命中時取最長匹配：

```xml
<lh-highlight content="{{longText}}" keywords="{{['双血脉', '八仓齐发']}}" />
```

## 大小寫敏感

預設大小寫歸一（命中段原樣輸出源文本）；`case-sensitive` 開啟後嚴格匹配：

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## 自訂命中樣式

`highlight-class` / `highlight-style` 透傳到命中段（追加在
`lh-highlight__mark` 類別名之後）：

```xml
<lh-highlight
  content="{{longText}}"
  keywords="双血脉"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## 內容截斷

`max-length`（>0）先截斷內容並追加省略號，再切分（省略號位置穩定，
不因關鍵詞分布漂移）：

```xml
<lh-highlight content="{{longText}}" keywords="八仓齐发" max-length="{{20}}" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| content | 文本內容 | `string` | `''` |
| keywords | 高亮關鍵詞（字串或陣列） | `string \| string[]` | `[]` |
| case-sensitive | 大小寫敏感（預設歸一匹配） | `boolean` | `false` |
| highlight-class | 命中段自訂類別名（追加到 `lh-highlight__mark`） | `string` | `''` |
| highlight-style | 命中段自訂內聯樣式 | `string` | `''` |
| max-length | 內容最大長度（>0 截斷並追加省略號，再切分） | `number` | `null` |
| highlight-label | 無障礙標籤（未傳取內容前 40 字摘要） | `string` | `''` |

## 無事件

本元件為純展示元件，不拋出事件。

## 無障礙

根節點 `aria-role="text"` + `aria-label` 預設取內容前 40 字摘要，
`highlight-label` 自訂優先；整段無命中時根類別名追加 `--plain`（不加修飾）。
