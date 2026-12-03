# Tabbar 底部標籤欄

應用級底部導覽：啟用項下標（受控 `model-value`）、圖示 + 文案、
角標（數字溢位 99+ / 圓點）。50px 高，`fixed` 底貼（z-index 1050，
高於 navbar，低於 floating-panel 與彈層堆疊），安全區留白預設開啟。
啟用鉗制、角標格式化、類別名與無障礙標籤走 share core 純函式。
不整合路由（按家族先例，只拋事件，導覽寫法見下方範例）。

> **平台差異（登記）**：`update:modelValue` 帶冒號事件名 AXML 無法以
> `on` + 駝峰形綁定（本倉既有登記），元件層仍
> `triggerEvent('update:modelValue')` 保證六端事件名契約，並同時拋
> `select`（`detail: { index }`）作為 AXML 可綁定的等價回寫通道——
> **本端使用方推薦綁定 `onSelect` 回寫 `model-value`**。
> 圖示走 iconfont 語意類，啟用態圖示優先 `activeIcon`（回退 `icon`）。

## 基礎用法

受控用法：`model-value` 綁定啟用下標，`onSelect` 回寫：

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: '首页', icon: 'home', activeIcon: 'home-fill' },
      { text: '订单', icon: 'order', badge: 5 },
      { text: '消息', icon: 'message', dot: true },
      { text: '我的', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## 角標與圓點

- `badge` 為數字：`>99` 顯示 `99+`，`1-99` 顯示數字，`0` / 負數不渲染；
- `badge` 與 `dot` 同傳時 `badge` 優先；`badge: true` 等價圓點。

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: '订单', icon: 'order', badge: 120 },   // 顯示 99+
  { text: '消息', icon: 'message', dot: true },  // 圓點
  { text: '动态', icon: 'star', badge: true },   // 圓點（badge 優先）
]
```

## 停用項

`disabled` 置灰且點選不拋事件：

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: '首页', icon: 'home' }, { text: '活动', icon: 'gift', disabled: true }]
```

## 非固定與安全區

`fixed` / `placeholder` / `safe-area-inset-bottom` 預設均為 `true`；
內嵌在頁面流中時關閉三者：

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## 路由連動（參考）

tabbar 不內建路由，常見用法：`onSelect` 裡按下標跳轉目標頁面，
頁面 `onShow` 回寫 `model-value` 保持啟用態同步。

## 無障礙

根節點 `aria-role="tablist"`；項級 `aria-role="tab"` +
`aria-selected`，可達名稱為「{text}，第 {n} 項」（啟用項追加「當前」，
share `getTabbarItemAria` 真源）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 啟用項下標（受控；越界鉗制，未傳歸零） | `number` | `undefined` |
| items | 標籤項列表 | `LhTabbarItem[]` | `[]` |
| fixed | 固定底部 | `boolean` | `true` |
| placeholder | fixed 時佔位防塌陷 | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全區留白 | `boolean` | `true` |

### LhTabbarItem

| 欄位 | 說明 | 型別 |
| --- | --- | --- |
| text | 標籤文案 | `string` |
| icon | 圖示名稱 | `string` |
| activeIcon | 啟用態圖示名稱（不傳用 icon） | `string` |
| dot | 圓點提示（與 badge 互斥） | `boolean` |
| badge | 數字角標（>99 顯示 99+；`true` 等價圓點） | `number \| true` |
| disabled | 停用該項 | `boolean` |

## Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 受控回寫（AXML 不可綁定，登記差異） | `{ index: number }` |
| select | 切換項（推薦綁定的回寫通道） | `{ index: number }` |
