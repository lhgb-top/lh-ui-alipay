# 執行時除錯清單（支付寶開發者工具）

本文檔是 lh-ui-alipay 的**真驗證**檢查清單。單測 / typecheck / verify:acss 門禁通過 ≠
小程式端可用——以下條目需在支付寶開發者工具中逐頁實測並回填結論。

## 當前規模

- 61 元件（23 首发 + 38 補齊，直接消費 share core 純函式）+ 2 命令式服務
- demo 頁 57 個（首頁含全部入口）；docs 頁 55 個
- 門禁狀態（2026-11-06 本會話已執行）：`pnpm build` ✅ / `verify:acss` 65 產物零違規 ✅ /
  `pnpm test` 625 測試全綠 ✅ / `typecheck` ✅ / `lint` 乾淨 ✅

## 準備

1. `pnpm build`（產出 dist/components/、dist/theme/、dist/icon/）
2. 支付寶開發者工具開啟 `miniapp/`（appid 見 `mini.project.json`；mini_npm 已隨 build 鏡像）
3. 首頁應列出全部 57 個 demo 入口

## 風險登記回填位

| 編號 | 風險 | 實測結論 |
| --- | --- | --- |
| R1 | npm 建置鏈（mini.project.json 形態，dist 鏡像 mini_npm） | 待回填 |
| R3 | ACSS 白名單與 WXSS 支援面差異 | 待回填 |
| R4 | 事件 detail 欄位形態差異 | 待回填 |

## 基礎與佈局（既有 23 元件回歸）

- [ ] button：type/size/plain/round/circle/loading/disabled 全形態渲染
- [ ] icon：iconfont 字形正常（app.acss 已引 dist/icon/iconfont.acss）
- [ ] input：float label 浮起、字數統計 `3/20`、clear 按鈕
- [ ] tag / checkbox / radio / switch：修飾類與勾選態（勾選標記由 `::after` 偽元素繪製，重點看）
- [ ] dialog：遮罩展示、catchtouchmove 滾動穿透攔截、z-index 走全域配置
- [ ] divider / space / row+col 柵格（Grid 定位以宿主節點為子項，重點看）
- [ ] layout / header / aside / main / footer：flex 佈局
- [ ] avatar / badge / card / empty / image（`my.previewImage` 下標轉換）
- [ ] message / loading 服務：掛載點元件訂閱、佇列裁剪、duration 語意

## 回饋與浮層（B1）

- [ ] alert：四種語意色、圖示、closable、plain
- [ ] drawer：四個 direction、mask-closable、尺寸
- [ ] dropdown：items 渲染、command 事件回呼參數、層外點按關閉
- [ ] popover：placement 預設定位（純 CSS）、箭頭、插槽內容
- [ ] tooltip：dark/light、placement
- [ ] popconfirm：confirm/cancel 事件、按鈕重用 lh-button（組合 usingComponents 解析）

## 導航與步驟（B2）

- [ ] tabs：標籤切換、滾動
- [ ] steps：步驟連線（offsetTops 等高估算，重點看）
- [ ] pagination：頁碼區間與省略號、翻頁
- [ ] breadcrumb：隱藏項
- [ ] timeline：時間線節點
- [ ] segmented：分段選擇器

## 表單增強（B3）

- [ ] input-number：加減、步進、停用
- [ ] select：下拉面板、選中回填
- [ ] slider：touch 拖曳取值
- [ ] rate：星級選擇
- [ ] form / form-item：校驗與錯誤文案

## 資料展示（B4）

- [ ] progress：線性/圓形進度
- [ ] skeleton：骨架行寬序列
- [ ] statistic：格式化數值
- [ ] transfer：穿梭框勾選搬運
- [ ] tree：扁平列表渲染、展開收起
- [ ] table：表頭/行渲染、scroll-view 滾動
- [ ] cascader：級聯面板列

## 日期與進階（B5）

- [ ] date-picker：日曆網格（Date 已 plain 化，重點看選中態）
- [ ] time-picker：時間列
- [ ] calendar：月曆
- [ ] virtual-list：scroll-view 滾動渲染視窗；`estimated-item-height` 動態高度模式（測量 patch 後視窗與 totalHeight 平滑收斂）
- [ ] notification：visible 驅動、duration 自動關閉；`stack` 堆疊佇列模式（多卡 translateY 偏移，測量校正時序看 R3）

## 重點實測項（建置管線剛改過，優先看）

- [ ] pagination **啟用態頁碼底色**：share 的 `.lh-pagination__page--active` 與 `:hover` 變體是逗號連體規則，淨化管線已改為按分片過濾（此前基底樣式被連坐刪除）——開啟 pagination demo 直接看當前頁高亮是否渲染
- [ ] table **斑馬紋**：share 的 `:nth-child(even)` 在淨化期改寫為 `--even` 修飾類，行斑馬由端側預計算補類承載——給 table 傳 `stripe` 屬性看隔行底色
- [ ] calendar / date-picker **日曆網格渲染**：logic 層已把 Date 物件 plain 化（year/month/day/狀態欄位），選中態與停用態重點看
- [ ] progress 的 `type="circle"`：canvas 2d 實繪（弧色不解析 CSS 變數——暗色模式需顯式傳 color；舊基礎库無 canvas node 時靜默跳過）
- [ ] 表單 aria：checkbox/radio/switch/slider/rate 根節點 aria 屬性（讀屏表現真機實測）；空 label 時 aria-label 空值落圖的讀屏回退
- [ ] config-provider demo 的暗色執行時切換（`.dark` 支路 + `page.dark` 複合選擇器在 ACSS 的解析支援度，R3）
- [ ] checkbox / radio / switch / dialog：勾選標記與滑塊由 share styles 的 `::after` 偽元素繪製——四種形態（預設/選中/停用/半選）逐一渲染看偽元素是否生效

## 市場調研補齊（M-a5 的 8 元件，新增實測面）

- [ ] collapse：手風琴/多開、受控 onChange 回寫、展開動畫（grid-template-rows 0fr/1fr）
- [ ] descriptions：border 模式、span 跨列、column 固定值佈局
- [ ] spinner：三檔尺寸、自訂顏色（border 圓環降級視覺，對端上觀感做判斷）
- [ ] affix：**CSS sticky 在頁面級與 scroll-view 內的表現**（R3 待回填）；offset-bottom 精確模式配 scroll-top 回寫
- [ ] backtop：頁面級 my.pageScrollTo 回頂；visibility-height 閾值顯隱
- [ ] anchor：`my.createSelectorQuery()` 頁面作用域批量測量（R3 待回填）；my.pageScrollTo selector 跳轉；高亮聯動
- [ ] menu：垂直手風琴展開、水平/折疊浮層子選單（CSS 預設方位近似定位）
- [ ] upload：my.chooseImage 選圖入列、max-count 滿額 exceed、accept/大小拒絕 reject、my.previewImage 預覽、刪除回寫

## 回填規範

- 每條記錄「✅ 通過 / ⚠️ 異常（截圖+控制台日誌）」
- 異常項登記到 `docs/alipay/alipay組件庫計畫.md` 的 R1–R4 風險表並同步 AGENTS.md「五」
- 平台差異確認後，把對應標頭註釋的「待 IDE 實測」標記改為實測結論與日期
