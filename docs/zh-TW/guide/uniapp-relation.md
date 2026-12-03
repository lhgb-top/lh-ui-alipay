# 與 lh-ui-uniapp 的關係

`@lh-ui/alipay` 與 `@lh-ui/uniapp` 同屬 lh-ui 家族 web 血脈，都服務支付寶小程式，
但定位**並行不替代**：

| 維度 | lh-ui-uniapp | lh-ui-alipay |
| --- | --- | --- |
| 技術棧 | uni-app（Vue 3 語法，編譯到 H5 + 支付寶小程式） | 支付寶小程式原生（Component + AXML/ACSS/SJS） |
| 適用工程 | 一套程式碼跨端（H5 + 小程式） | 純支付寶小程式原生工程 |
| 執行時依賴 | vue3 執行時（uni-app 編譯鏈） | **零第三方框架**，只有 `@lh-ui/share` |
| 元件形態 | easycom SFC 原始碼（`.vue`） | 原生元件目錄（`.ts` + `.axml` + `.acss` + `.json`） |
| 分發 | npm 原始碼（easycom 路徑） | npm 原始碼（`usingComponents` 宣告） |
| 真驗證 | uni-app 編譯 + 開發者工具 | 支付寶開發者工具直接開啟 demo 工程 |

## 選擇建議

- 工程需要 H5 與多端小程式共享程式碼 → **uniapp**
- 純支付寶小程式工程、追求零框架開銷與原生生態直連 → **alipay**

## 共用資產

兩端共用 `@lh-ui/share` 的 core 純函式、locales 文案與 SCSS 唯一樣式源；樣式淨化管線
（`build-styles`）、`verify-acss` 白名單門禁與 iconfont 管線**同源、三端同步**
（uniapp / wxapp / alipay），改一處需三倉同步。
