# List 滾動列表

觸底自動載入（分頁串流）：`scroll-view` 承載（`scroll-y` + `lower-threshold` +
`onScrollToLower`），狀態機與觸底門消費 `@lh-ui/share/lib/core/list/logic`；
loading 指示內嵌 `lh-spinner`，finished / error 文案走 share 語言包。

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">山水第一條</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">花鳥第二條</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">人物第三條</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">沒有更多了</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以支付寶開發者工具預覽為準</p>

> **平台差異（登記）**：捲動載體是元件自渲染的 `scroll-view`（`height` prop
> 指定容器高度）；頁面級捲動場景由使用方頁面自行驅動（元件受控工作）。
> `empty-text` / empty 插槽因內容計數不可得（小程式執行時拿不到預設插槽子節點
> 清單）在本端不生效，如需空態請用 `finished` + 自渲染 `lh-empty`。

## 基礎用法

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['山水第一条', '花鸟第二条'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // 拉到資料：追加條目並置 loading=false；拉完置 finished=true；失敗置 error=true
      this.setData({ items: this.data.items.concat(['人物第三条']), loading: false })
    }, 800)
  },
})
```

## 失敗重試

`error` 態底部渲染「載入失敗，點選重試」，點選後元件回寫 `update:error` 並
重新觸發 `load`（使用方拉資料）。

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| loading | 載入中（底部渲染 loading 插槽，期間不重複觸發觸底） | `boolean` | `false` |
| finished | 全部載入完（底部渲染「沒有更多了」，停止觸底監聽） | `boolean` | `false` |
| error | 載入失敗（底部渲染重試入口，點選重觸發 load） | `boolean` | `false` |
| offset | 觸底提前量 px（對應 scroll-view 的 lower-threshold） | `number` | `100` |
| immediate-check | 掛載後立即檢查一次（首屏可觸底時直接觸發 load） | `boolean` | `true` |
| height | 捲動容器高度 px（0 = 不設定，交由使用方容器約束） | `number` | `0` |
| empty-text | 空態文案（本端不生效，僅保留契約位） | `string` | — |
| aria-label | 無障礙名稱 | `string` | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| load | 觸底（或掛載即時檢查命中）：使用方拉資料後更新 loading/finished/error | — |
| update:error | error 態點選重試時回寫（`{ value: false }`） | `{ value }` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default（預設） | 列表條目內容 |
| loading | 載入中提示（預設 `lh-spinner`） |
| finished | 到底提示（預設「沒有更多了」走語言包） |
| error | 失敗提示（預設「載入失敗，點選重試」，點選重觸發 load） |

## 無障礙

根節點 `aria-role="feed"`，`aria-label` 未傳時由 share core 的
`getListAria` 按狀態生成兜底播報（載入中 / 到底 / 失敗重試）。
