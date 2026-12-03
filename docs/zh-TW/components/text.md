# Text 文字

排版級別 / 語義色 / 布林修飾 / 省略 / 複製的文字元件（Ant Design Mini / Vant / TDesign 均提供）。

> 端上適配：view 無文字裝飾渲染能力，underline 修飾經 logic 層內聯 style 落到
> `<text>` 內容節點；copyable 以 `copy-text` 為複製內容來源（MP 無法探測插槽文字），
> 複製走 `my.setClipboard`，成功後文案短暫切為「已複製」。

<div class="sim-frame">
  <div class="lh-text lh-text--h1">h1 級標題文字</div>
  <div class="lh-text lh-text--h2">h2 級標題文字</div>
  <div class="lh-text lh-text--p">正文文字（p 級別）。</div>
  <div class="lh-text lh-text--caption">說明文字（caption 級別）。</div>
  <div class="lh-text lh-text--secondary">次要文字</div>
  <div class="lh-text lh-text--success">成功文字</div>
  <div class="lh-text lh-text--warning">警告文字</div>
  <div class="lh-text lh-text--danger">危險文字</div>
  <div class="lh-text lh-text--strong">加粗文字</div>
  <div class="lh-text lh-text--underline">下劃線文字</div>
  <div class="lh-text lh-text--mark">標記文字</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">停用文字</div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-text level="h2" type="danger">标题文本</lh-text>
<lh-text ellipsis="{{true}}">单行省略文本……</lh-text>
<lh-text copyable copy-text="要复制的内容" onCopy="onCopy">可复制文本</lh-text>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| level | 排版級別（h1~h6 / p / caption） | string | `p` |
| type | 語義顏色（default / secondary / success / warning / danger） | string | `default` |
| strong | 加粗 | boolean | `false` |
| italic | 斜體 | boolean | `false` |
| underline | 下劃線 | boolean | `false` |
| mark | 高亮標記 | boolean | `false` |
| code | 程式碼形態 | boolean | `false` |
| ellipsis | 省略：true 單行，數值為多行行數 | boolean / number | `false` |
| copyable | 可複製（copy-text 為內容來源） | boolean | `false` |
| copy-label | 複製按鈕文案 | string | `复制` |
| copy-text | 複製內容（端內唯一可靠來源） | string | `''` |
| disabled | 停用（複製按鈕不渲染） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onCopy | 複製成功 | `{ text }` |
