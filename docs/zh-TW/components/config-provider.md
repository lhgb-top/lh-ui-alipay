# ConfigProvider 設定

小程式沒有 provide/inject，全域設定走 **JS 模組單例 + 事件發射**（與 share 的
LhLocale 純事件發射器形態同源）。

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" 包裝：.dark 類別沿層疊切換暗色令牌</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">主要按鈕</button>
    <button class="lh-button lh-button--default lh-button--medium">預設按鈕</button>
  </div>
  <div class="lh-tag lh-tag--primary">暗色下的標籤</div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（右上角主題開關可對比明色）</p>

## JS 設定（推薦）

`app.ts`：

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // 全域尺寸兜底
      zIndex: 2000,        // 彈層層級基準
      locale: 'zh-CN',     // 語言
      theme: 'cerblue',    // 主題預設名
    })
  },
})
```

任意位置讀取或訂閱變化：

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('配置变化', next)
})
```

## 視圖包裝（暗色模式）

暗色令牌以 `.dark` 類別層疊生效。套一層包裝元件即可切換整個子樹的明暗：

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| 方法 / 屬性 | 說明 |
| --- | --- |
| `setLhConfig(patch)` | 合併更新設定並通知監聽者 |
| `getLhConfig()` | 讀取當前設定（唯讀視圖） |
| `onLhConfigChange(fn)` | 訂閱變化，傳回取消訂閱函式 |

## ConfigProvider Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| mode | 主題模式（light / dark） | string | `light` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 被包裝的子樹 |
