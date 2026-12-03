# TreeSelect 樹選擇

觸發器 + 內嵌 lh-tree 面板的樹選擇器（TDesign / Ant Design Mini 均提供）。

> 端上適配：share core 沒有 tree-select 模組，與 wxapp / uniapp 端同構（樹的全部
> 純邏輯在 lh-tree 裡消費 core/tree 純函式，本元件零拷貝，內嵌 lh-tree 經 json
> usingComponents 相對路徑組合）；面板在元件樹內以內聯 fixed style 定位（無
> root-portal）+ SelectorQuery 度量 + share popper 純數學（寬度跟隨觸發器）；面板
> a:if 控制：每次開啟樹重新掛載，以當前值作為 default-*-keys 初值（端內樹為非受控
> 態，open 重建即回顯口徑）。單選點節點即選取並關閉；多選勾選走 checkbox（父子
> 級聯）。wxapp 的 update:model-value 事件端上以 change 承載。

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">華東 / 浙江</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="选择地区"
  onChange="onChange"
></lh-tree-select>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 樹資料（key / label / children / disabled） | array | `[]` |
| model-value | 當前值（單選 string / 多選 string[]） | string / string[] | `null` |
| multiple | 多選（顯示勾選框，父子級聯） | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| placeholder | 佔位文字 | string | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 選取變化 | `{ value }` |
