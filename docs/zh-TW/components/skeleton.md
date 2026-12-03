# Skeleton 骨架屏

內容佔位：`loading` 為 true 時渲染頭像佔位 + 文字行（shimmer 動畫），否則渲染預設插槽的真實內容。

> 端上差異：骨架項不是獨立子元件，行直接以修飾類 + 內聯寬度渲染在容器範本內
> （減少自訂元件巢狀層級）；`#item` 具名插槽（按行號客製）端上不支援，
> 固定渲染文字行序列，末行自動縮短為 60%。

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-skeleton></lh-skeleton>
```

## 頭像與行數

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` 渲染圓形佔位（純 CSS 元素），`rows` 控制文字行數，末行自動縮短。

## 骨架 ⇄ 真實內容

```xml
<lh-button size="small" onClick="onToggle">切换 loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>真实内容，loading 为 false 时渲染。</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| loading | 是否展示骨架（false 渲染預設插槽） | boolean | `true` |
| rows | 文字行數（末行自動縮短） | number | `3` |
| avatar | 是否展示頭像佔位 | boolean | `false` |
| animated | 是否開啟動畫（shimmer） | boolean | `true` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | `loading` 為 false 時渲染的真實內容 |

## Events

元件為純展示型，無輸出事件。
