# Dropdown 下拉選單

資料驅動選單（`items` prop），點按觸發器受控展開，選單項點按發 `command` 事件。

> 端上適配：選單定位為 placement 預設 class（純 CSS），無 DOM 測量；
> 層外攔截層為結構性元素（內聯 fixed 定位），share 無對應 BEM 類別。
> hover 觸發與 showAfter / hideAfter 延遲為滑鼠語意，端上忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">點我展開選單</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">新建檔案</div>
      <div class="lh-dropdown__item">匯入檔案</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">儲存</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>点我展开菜单</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: '新建文件', command: 'new' },
      { label: '导入文件', command: 'import' },
      { label: '保存', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| items | 選單項（label / command / disabled / divided） | array | `[]` |
| placement | 彈出位置（top / bottom / left / right 及 -start / -end） | string | `bottom-start` |
| trigger | 觸發方式（僅 click 端上有效） | string | `click` |
| disabled | 觸發器停用 | boolean | `false` |
| hide-on-click | 點選單項後關閉 | boolean | `true` |
| max-height | 選單最大高度 | number / string | — |
| popper-class | 彈層自訂類別名 | string | — |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onCommand | 選單項點按 | `{ command, item, index }` |
| onClose | 關閉 | — |
