# Autocomplete 自動補全

輸入即過濾的自動補全輸入框（Ant Design Mini / TDesign 均提供）。

> 端上適配：建議面板在元件樹內以內聯 fixed style 定位（無 root-portal，同本倉
> 浮層先例）+ 頁內透明遮罩；定位為 SelectorQuery 測量 + share popper 純數學
> （AGENTS 五.8 浮層口徑），測量失敗時面板保持隱藏佔位；選取回填 label，
> change 提交 value（share 契約）。鍵盤導覽（上下高亮 / Esc / Enter）不接入：
> MP input 無按鍵事件。wxapp 的 update:model-value 事件端上以 change 承載
> （連字號 + 冒號無法在 AXML 綁定）。

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="輸入北 / 上試試" readonly />
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入过滤"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前值（輸入態即查詢串；選取後為選項 value） | string | `''` |
| options | 選項（label 展示與輸入回填，value 提交；可 disabled） | array | `[]` |
| case-sensitive | 過濾大小寫敏感 | boolean | `false` |
| trim | 過濾前 trim 查詢串 | boolean | `true` |
| placeholder | 佔位符 | string | `''` |
| disabled | 停用 | boolean | `false` |
| open-on-focus | 聚焦即展開建議面板 | boolean | `true` |
| placement | 彈出方位 | string | `bottom` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 輸入 / 選取回寫 | `{ value }` |
| onSelect | 選取選項 | `{ value, option }` |
| onVisibleChange | 面板顯隱 | `{ visible }` |
| onFocus | 輸入框聚焦 | `{}` |
