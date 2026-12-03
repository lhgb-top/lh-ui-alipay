# 常見問題

## 如何按需引入？

頁面 json 的 `usingComponents` 顯式宣告即天生按需——未宣告的元件不進包：

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## 樣式覆寫與主題訂製

- 元件 json 固定 `addGlobalClass: true` + `styleIsolation: 'shared'`：頁面 acss 可直接
  覆寫元件內部類別名（`lh-button--primary` 等 BEM 類別）。
- 顏色/圓角/字級全部走 `var(--lh-*, fallback)` 令牌：改令牌即換膚，別覆寫具體屬性。
- 暗色：`page.dark` 自動生效；局部暗色用 [ConfigProvider](/components/config-provider)
  的 `mode="dark"` 包裝（`.dark` 類別沿 DOM 級聯）。

## px 與 rpx

元件庫一律 px 直出（與 uniapp 端同口徑）。需要隨螢幕縮放時，在使用方側自行換算，
或對頁面根節點做整體 `transform: scale` 的方案由使用方自擔。

## setLhConfig 之後元件沒變？

全域配置是元件**計算 class 時**的兜底讀取，已掛載實例不會自動重算。建議在 `app.ts`
啟動時一次性設定；確需執行時切換的，觸發一次元件屬性更新（或重建節點）。詳見
[端差異 · 行為差異點](/guide/differences)。

## vendor/ 目錄是什麼？

`scripts/local-share-sync.mjs` 在非家族佈局（同級找不到 `../lh-ui-share`）下，
把 npm 套件 `@lh-ui/share` 的產物同步進 gitignore 的 `vendor/` 供建置讀取。它和
`dist/` 一樣是本地产物，不要提交、不要手改。

## 建置产物可以手改吗？

不可以。`lh-<name>.acss`、`src/theme/index.acss`、`src/icon/icon-map.ts`、
`docs/.vitepress/theme/lh-styles.css` 均為腳本生成：改 share 倉的樣式源後重跑
`pnpm build:styles`；改文件站模擬器樣式重跑 `pnpm build:docs-styles`。

## 跨端怎麼選？

跨端（H5 + 小程式一套程式碼）選 uniapp 端；純支付寶小程式原生工程、零框架開銷選本倉。
兩者共享 share 契約與樣式源，API 一致，遷移成本在執行時邊界（見
[端差異](/guide/differences)）。
