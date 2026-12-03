# Icon 圖示

小程式不支援 `<svg>`，圖示走 **iconfont 字型**（base64 內嵌，自足無字型檔案依賴）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> 使用前需在 `app.acss` 引入 `@lh-ui/alipay/dist/icon/iconfont.acss`（見安裝文件）。

## 尺寸

`size` 為數值時按 px 渲染（`fontSize`）：

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## 顏色

顏色走內聯 `style`（ACSS 無 currentColor 繼承語意，不能靠 class 傳色）：

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| name | 圖示名（share 的 `LH_ICON_SVGS_CONST` 清單） | string | — |
| size | 尺寸（數值 px） | number / string | 繼承字級 |
| color | 顏色（CSS color 值） | string | 繼承顏色 |

## 說明

圖示源在 `@lh-ui/share` 的 `src/core/icon/svgs.ts`，由本倉 `build:iconfont`
編譯為 base64 ttf；新增圖示請改 share，再重跑構建。
