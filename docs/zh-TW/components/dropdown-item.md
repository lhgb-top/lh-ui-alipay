# DropdownItem 下拉選單項目

獨立的下拉選單項目（command / disabled / divided），與 lh-dropdown 資料驅動容器配合或
自由拼裝。

> 端上適配：wxapp 的點選經 parent relations 上拋 command 給容器（hideOnClick 時
> 由容器自動關閉）；支付寶端容器為 items 資料驅動單元件（無 relations 註冊面），
> 本元件為獨立宣告式元件：點選只發 click { command }，由使用方自行聯動容器。

<div class="sim-frame">
  <div class="lh-dropdown__item">編輯</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">刪除</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">分享（停用）</div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">编辑</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">删除</lh-dropdown-item>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| command | 指令值（點選時經 click 事件上拋） | string / number | — |
| disabled | 停用 | boolean | `false` |
| divided | 顯示分隔線 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 點選（停用時不觸發） | `{ command }` |
