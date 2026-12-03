# Menu 導覽選單

垂直 / 水平導覽選單（TDesign Menu 同類）。

> 端上適配（頭註解已登記）：資料驅動 `items`（label / key / disabled / children，取代插槽子元件）；無 hover——垂直內嵌模式為**手風琴式展開**（share `toggleMenuOpen` 真源驅動，unique-opened 單開），水平 / 摺疊模式重用浮層（`.lh-sub-menu__popper` + 內嵌 fixed 層外攔截層，方位為 CSS 預設近似定位）；整樹扁平成行視圖（AXML 無遞迴範本），縮排改行級內嵌 `padding-left` 補償；鍵盤導覽不實作（小程式無鍵盤事件）。share 的 `moveMenuFocus`（DOM tabIndex 外殼，已 @deprecated）廢棄不引。

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">工作台 ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">概覽</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">分析</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">系統設定</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">登出</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: '工作台', children: [{ key: '1-1', label: '概览' }] },
      { key: '2', label: '系统设置' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| items | 選單項目（key / label / disabled / children） | array | `[]` |
| mode | 模式（vertical / horizontal） | string | `vertical` |
| collapse | 摺疊（僅 vertical，窄條 + 浮層子選單） | boolean | `false` |
| active | 目前活躍 key（受控） | string / number | — |
| open-keys | 展開的子選單 keys（受控；未傳自持） | array | — |
| unique-opened | 子選單互斥展開 | boolean | `false` |
| z-index | 浮層層級（未設定走全域設定） | number | 全域設定 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onSelect | 選單項目點按 | `{ key, item, path }` |
| onOpenChange | 子選單展開/收起 | `{ openKeys, key, opened }` |
