# NoticeBar 公告欄

橫向通告條：跑馬燈捲動播報（`mode="roll"`）或靜止展示
（`mode="none"`），左側通告圖示 + 關閉按鈕，`\n` 分隔多行時逐條
輪替。捲動幾何（是否溢出、時長換算、無縫循環複製份數、首播延遲）
全部為 share 純函式；端上以 `setData` 驅動 `transform: translateX`
影格步進（小程式 CSS animation 的重啟 / 輪替不可控）。

> **平台差異（登記）**：捲動位移按 share 契約編排「右沿進 → 左沿
> 出」（一輪距離 = 內容寬 + 容器寬，時長由 share
> `noticeRollDurationMs` 換算），影格步進 ≈ 30fps（端上效能折衷）；
> 捲動態文案先經 setData 落 share `noticeLoopText` 的複製形態
> （渲染回呼確認後重測內容寬）。測量任一環節失敗 → 靜態展示
> （降級路徑必須保留）。`replay` 事件於每輪循環重播時拋出（多行
> 時即輪替訊號）；關閉為端內一次性態（`close` 事件 + 隱藏，
> props 變化時還原）。

## 基礎用法

```xml
<lh-notice-bar text="价格调整通知：全场水墨主题组件 8 折起，活动截至本月底。"></lh-notice-bar>
```

## 多行逐條輪替

`\n` 分隔的文案逐條捲動（每輪 `replay` 後切下一條，循環到首條）：

```xml
<lh-notice-bar text="{{ '系统维护通知：今晚 22:00-23:00\n新版组件已发布，欢迎体验' }}"></lh-notice-bar>
```

## 靜止模式

`mode="none"` 不捲動（內容溢出時按樣式截斷）：

```xml
<lh-notice-bar text="静止公告" mode="none"></lh-notice-bar>
```

## 速率與首播延遲

`speed` 為捲動速率（px/s，預設 60）；`delay` 為首播延遲（ms，
預設 1000）：

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}"></lh-notice-bar>
```

## 左側圖示與關閉按鈕

```xml
<lh-notice-bar text="{{text}}" left-icon="sound" closeable="{{true}}" onClose="onNoticeClose"></lh-notice-bar>
```

```ts
Page({
  onNoticeClose() {
    // 關閉為端內隱藏；props 變化（如換文案）時還原顯示
  },
})
```

## 手動複播

經 `selectComponent` 呼叫 `replay()` 重置輪替並重新測量編排：

```ts
this.selectComponent('#notice').replay()
```

## 無障礙

根節點 `aria-role="region"` + `aria-label`（目前播報文案，
share `getNoticeBarAria` 兜底）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| text | 播報文案（`\n` 多行逐條輪替） | `string` | `''` |
| mode | 播報模式 | `'roll' \| 'none'` | `'roll'` |
| speed | 捲動速率 px/s | `number` | `60` |
| delay | 首次播放延遲 ms | `number` | `1000` |
| closeable | 右側關閉按鈕 | `boolean` | `false` |
| left-icon | 左側通告圖示名稱 | `string` | `''` |

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| close | 點選關閉按鈕（端內隱藏） | 無 |
| replay | 每輪循環重播（多行輪替訊號） | 無 |

## 方法

| 方法名 | 說明 |
| --- | --- |
| replay | 手動複播：重置輪替索引與端內關閉態，重新測量編排 |
