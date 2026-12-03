# Mentions @提及

@ 提及輸入框：輸入尾部 @ 觸發候選面板，選取寫回 `prefix + label + 空格`（TDesign /
Ant Design Mini 均提供）。

> 端上適配：游標位置不可讀取（MP input 的 onInput 不攜帶游標），一律以文字結尾
> 作為游標（僅支援「在文字尾部 @ 觸發」，與 uniapp MP 分支同口徑）；建議面板在
> 元件樹內以內嵌 fixed style 定位 + SelectorQuery 度量 + share popper 純數學；
> 鍵盤導覽不接入（MP 無鍵盤事件）。wxapp 的 update:model-value 事件端上以
> change 承載（連字號 + 冒號無法在 AXML 綁定）。

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="你好 @張三 " readonly />
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入 @ 触发提及"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 目前文字（含 @ 片段） | string | `''` |
| options | 候選成員（label 寫回文字，value 機器識別碼；可 disabled） | array | `[]` |
| prefix | 觸發字元 | string | `@` |
| placeholder | 佔位符 | string | `''` |
| disabled | 停用 | boolean | `false` |
| multiline | 多行（textarea 形態） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 文字變化 | `{ value }` |
| onSelect | 選取候選 | `{ option }` |
| onVisibleChange | 面板顯隱 | `{ visible }` |
