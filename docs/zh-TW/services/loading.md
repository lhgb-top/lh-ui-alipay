# Loading 載入遮罩

命令式服務，全螢幕遮罩 + 旋轉圖示，與 message 同為**掛載點元件模式**。

<div class="sim-frame">
  <!-- .lh-loading 是 absolute/fixed 遮罩，模擬器內降級為局部塊 -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">載入中</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 引入掛載點

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## 服務呼叫

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: '載入中' })
setTimeout(() => closeLhLoading(), 1500)

// 不帶文案
showLhLoading()
closeLhLoading()
```

## Options

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| text | 提示文案 | string | — |
| background | 遮罩背景色（CSS color） | string | 主題遮罩色 |
| spinner | 展示旋轉圖示 | boolean | `true` |

## 行為說明

- 單例遮罩：多次 `showLhLoading` 只更新文案 / 背景，不會疊層
- 遮罩 `catchtouchmove` 攔截滾動穿透（lockScroll 語意）
- 未掛載 host 時服務不報錯，只打開發期 `console.warn`
