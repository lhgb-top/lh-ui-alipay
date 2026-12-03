# 平台能力與驗證

支付寶小程式原生執行時的能力邊界、元件庫的適配策略，以及「單測通過 ≠ 小程式可用」的
真驗證流程。

## 平台能力矩陣（P0 元件逐條結論）

| 元件 | 原生實作方式 | 降級 / 注意 |
| --- | --- | --- |
| button | `<button>` 內建標籤 + 自訂樣式 | 保留 open-type 支付寶開放能力（getAuthorize 等），回呼統一經 `onGetAuthorize` / `onError` 透傳為 `opentypeevent` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 字體 | 不支援 `<svg>`；iconfont 管線與 uniapp 同源 |
| input | `<input>` / `<textarea>` 內建標籤 | v-model 對應 `onInput` + `value` 受控；平台屬性透傳 |
| tag | `<view>` 純樣式 | 無平台差異 |
| checkbox / radio | 自繪 view（樣式可控、與 vue3 視覺一致） | group 語意用元件內 `triggerEvent` 模擬 |
| switch | 自繪 view | 內建 `<switch>` 樣式難統一，棄用 |
| dialog | 頁面級 mask + 自訂動畫，`catchTouchMove` 攔截滾動穿透 | ESC 關閉不生效（無鍵盤） |
| config-provider | JS 模組單例 + 事件發射 | 無 provide/inject |
| message / loading | 掛載點元件 + 模組級 store 推送 | 頁面各放一個 host；未掛載時開發期告警 |

後續批次元件的平台適配結論逐批回填本表（彈層定位、picker、scroll-view 重用等）。

## ACSS 白名單

小程式對樣式有靜默丟棄行為（不支援的寫法不報錯、直接失效），元件庫用兩道防線：

1. **建置期淨化**：`build:styles` 把 share 樣式來源機械變換為合法 ACSS（見
   [端差異](/guide/differences) 的樣式清單）。
2. **產物門禁**：`verify:acss` 掃描全部生成產物（theme / iconfont / 元件 / 服務宿主），
   命中萬用字元、屬性選擇器、`:not()`、`:nth-*`、裸標籤、`:hover`、`@media prefers-*`
   即建置失敗；作為 `prepublishOnly` 硬卡。

## 真驗證（不可替代）

單測 / typecheck / 門禁通過只覆蓋 JS 邏輯層與產物合法性，**視覺與互動必須真機鏈路**：

1. 支付寶開發者工具開啟 `miniapp/` 目錄
2. 工具選單「建置 npm」（本倉 demo 鏡像已預置 `mini_npm/`，建置後覆蓋為一致形態）
3. 編譯預覽首頁，逐元件進入 demo 頁走查
4. 重點：明暗主題切換（config-provider 包裝 `.dark` 級聯）、彈層遮罩（dialog 滾動穿透）、
   命令式服務（message / loading 掛載點）

## 最低基礎库與工程配置

- 元件庫只用基礎元件 API（`Component` / CSS 變數），無高階基礎库依賴；
  demo 工程由支付寶開發者工具直接開啟 `miniapp/` 目錄編譯。
- 使用方工程需支援 **npm 建置**與 **CSS 變數**（基礎库 2.x 均滿足）。
