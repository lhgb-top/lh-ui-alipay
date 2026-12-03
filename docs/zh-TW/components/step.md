# Step 步驟

獨立的步驟條節點（圓圈圖示 + 標題 / 描述），與 lh-steps 資料驅動容器配合或獨立拼裝。

> 端上適配：wxapp 的位置參數（index / status / clickable / lineLast）由容器經
> parent relations 下發；支付寶端容器為 items 資料驅動單元件（無 relations 註冊面），
> 本元件改為**獨立宣告式 props**，點選直接發 select 交使用方回寫容器 current。

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">下單</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">支付</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">發貨</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">簽收</div></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-step title="支付" description="等待付款" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題 | string | `''` |
| description | 描述文案 | string | `''` |
| icon | 自訂圖示（回退鏈最高優先；finish ✓ / error ✕ / 序號依次兜底） | string | `''` |
| index | 步驟序號（從 0 起；圖示回退與 select 回參用） | number | `-1` |
| status | 步驟狀態（wait / process / finish / error） | string | `wait` |
| clickable | 可點選（點選發 select） | boolean | `false` |
| line-last | 行末項（連接線由 --line-last 類摘除） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onSelect | 點選（clickable 時） | `{ index }` |
