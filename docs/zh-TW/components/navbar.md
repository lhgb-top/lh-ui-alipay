# Navbar 頂部導覽列

應用級導覽語意條：標題置中 + 左右操作區（文字 / 圖示任一即渲染），
44px 高（對齊原生血脈 navbar 令牌），`fixed` 固定頂部（z-index 1000，
低於 floating-panel 與彈層堆疊）+ 佔位塊防塌陷。導覽存在性判定、類別名與
無障礙標籤走 share core 純函式。

> **平台差異（登記）**：`placeholder` 為「預設跟隨 fixed」三態語意，
> 小程式 Boolean property 無 undefined 形態，故宣告為任意型別
> （`type: null`）：未傳 = 跟隨 `fixed`；顯式 `false` 才關閉佔位。
> 圖示走 iconfont 語意類別（`lh-iconfont lh-iconfont--{{name}}`），
> 純圖示左側按鈕的螢幕閱讀器名稱走 share locales 的「返回」兜底。
> 事件 `left-click` / `right-click` 在 AXML 中以 `onLeftClick` /
> `onRightClick` 綁定（連字號事件名 → 駝峰綁定）。

## 基礎用法

```xml
<lh-navbar title="订单详情" left-text="返回" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## 固定頂部 + 佔位

`fixed` 固定後預設渲染 44px 佔位塊（`placeholder` 未傳時跟隨 `fixed`）；
版面配置已自帶佔位時可顯式關閉：

```xml
<lh-navbar title="首页" fixed="{{true}}"></lh-navbar>
<lh-navbar title="首页" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## 右側操作區

文字與圖示可同顯：

```xml
<lh-navbar title="设置" right-text="更多" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## 無邊框

`bordered` 預設 `true`（底部分隔線），傳 `false` 去除：

```xml
<lh-navbar title="纯净导航" bordered="{{false}}"></lh-navbar>
```

## 無障礙

根節點 `aria-role="nav"` + `aria-label`（`title` 優先，否則 share
兜底識別碼）；純圖示左側按鈕另有 `aria-label`（`left-text` 優先，
否則 locales「返回」）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 中間標題 | `string` | `''` |
| left-text | 左側按鈕文字（與 left-icon 可同顯） | `string` | `''` |
| left-icon | 左側圖示名稱 | `string` | `''` |
| right-text | 右側按鈕文字（與 right-icon 可同顯） | `string` | `''` |
| right-icon | 右側圖示名稱 | `string` | `''` |
| bordered | 底部分隔線 | `boolean` | `true` |
| fixed | 固定頂部 | `boolean` | `false` |
| placeholder | fixed 時佔位防塌陷（未傳 = 跟隨 fixed） | `boolean` | `undefined` |

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| left-click | 點選左側區（未渲染左側區不拋出） | 無 |
| right-click | 點選右側區（未渲染右側區不拋出） | 無 |
