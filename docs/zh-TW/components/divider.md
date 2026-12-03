# Divider 分隔線

區隔內容的分隔線，支援水平 / 垂直與帶文案形態。

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">章節一</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">章節二</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## 帶文案

> 端內差異：vue3 / uniapp 端用預設插槽承載文案；小程式無法探測插槽是否有內容，
> 端內等價 prop 為 `text`，插槽內容會拼接展示在文案之後。

```xml
<lh-divider text="章节一"></lh-divider>
<lh-divider text="靠左" label-position="left"></lh-divider>
<lh-divider text="点线" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| dashed | 虛線 | boolean | `false` |
| text | 文案（端內等價形態，見上方差異說明） | string | — |
| label-position | 文案對齊（left / center / right） | string | `center` |
| border-style | 邊框樣式（dashed / dotted），優先於 dashed | string | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 追加在 text 文案之後的內容（見上方端內差異說明） |
