# RootPortal 彈層承載

彈層承載基建：把彈層內容固定到視區層級，解決彈層被父級 z-index 壓蓋的問題
（對齊 uniapp / wxapp 的 lh-root-portal）。

> 端上適配：支付寶小程式**無原生 root-portal 標籤**（wxapp 基礎庫 ≥ 2.25.2 走原生
> `<root-portal>` 脫離頁面樹）：本端恆為**頁內 fixed view 兜底形態**，不脫離頁面
> 節點樹，層級靠 z-index 模組分配（自 2000 遞增，z-index prop 未傳時自動分配）；
> 被父級 overflow 截斷的場景端上無解，使用方需保證祖先鏈無 overflow 裁剪。
> 容器固定 pointer-events: none 讓點選穿透到頁面；各彈層在自身節點還原
> pointer-events: auto。容器樣式全量走 logic 層內聯 style（share 無 root-portal
> 樣式源，結構性元素不自造 class），本元件無 acss 產物。

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">宿主內容</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">經承載的懸浮元素</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    悬浮内容
  </view>
</lh-root-portal>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| z-index | 層級（0 / 未傳由 overlay 模組自 2000 遞增分配） | number | `0` |
