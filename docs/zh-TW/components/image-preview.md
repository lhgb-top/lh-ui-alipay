# ImagePreview 圖片預覽

圖片預覽：**降級為原生 API 薄殼**——本端不自繪遮罩 / 圖片層 / 手勢區，
縮放與滑動免費獲得自 `my.previewImage` 原生能力；元件本體只承載
default slot（觸發器包裹位）+ `open` / `close` 方法，API 面與六端契約對齊。

> **平台差異（登記）**：web 三端自繪預覽（portal + 手勢），三小程式端
> 降級為原生 `previewImage` 薄殼（share core 同一份下標換算真源）。
> 支付寶 `my.previewImage` 的 `current` 參數是 **urls 下標（number）**
> 而非微信的 URL 字串（本端 `open(index)` 的下標經 share
> `resolveImagePreviewIndex` 歸一後直接傳入）。`success` / `fail` 回呼：
> success → 回寫 `model-value` 並拋 `change` 事件；fail → 靜默告警兜底
> （回呼觸發時機以支付寶開發者工具實測為準，R3）。`close()` 為端差異：
> 支付寶無關閉原生預覽的程式化介面，`close()` 只置 `model-value = -1`
> 並拋 `close` 事件。`show-index` / `show-close` / `close-on-press-overlay` /
> `swipe-duration` / `min-zoom` / `max-zoom` 為**佔位屬性**：為對齊六端
> API 面而宣告，原生預覽不消費，登記不生效。

## 基礎用法

元件包裹觸發器（default slot），方法驅動喚起原生預覽：

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">预览图片</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## 指定起始下標

`open(index)` 的下標經 share `resolveImagePreviewIndex` 歸一：
`loop=true`（預設）時越界下標按總數取模回繞（含負數），`loop=false`
時 clamp 到首 / 末張：

```ts
this.selectComponent('#preview').open(2) // 從第 3 張開啟
this.selectComponent('#preview').open(4) // 3 張圖：loop 回繞到下標 1，非 loop clamp 到末張
```

## 關閉

```ts
this.selectComponent('#preview').close()
```

端差異：支付寶無原生關閉 API，`close()` 只回寫受控態（`model-value = -1`）
並拋 `close` 事件，登記見元件頭註解。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| images | 圖片地址列表 | `string[]` | `[]` |
| model-value | 當前下標（受控；-1 = 關閉） | `number` | `-1` |
| loop | 循環翻頁 | `boolean` | `true` |
| show-index | 展示下標指示（佔位，原生預覽不消費） | `boolean` | `true` |
| swipe-duration | 滑動動畫時長 ms（佔位，原生預覽不消費） | `number` | `300` |
| close-on-press-overlay | 點選遮罩關閉（佔位，原生預覽不消費） | `boolean` | `true` |
| show-close | 展示關閉按鈕（佔位，原生預覽不消費） | `boolean` | `true` |
| min-zoom | 雙指縮放下限（佔位，原生預覽自管縮放） | `number` | `1` |
| max-zoom | 雙指縮放上限（佔位，原生預覽自管縮放） | `number` | `3` |

## 事件

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 原生預覽喚起成功時觸發（open 成功路徑） | `{ index: number }` |
| close | `close()` 呼叫時觸發 | `{}` |

## 方法

透過 `selectComponent` 拿到元件實例後呼叫：

| 方法名 | 說明 | 參數 |
| --- | --- | --- |
| open | 喚起原生預覽，下標歸一（預設 0；loop 回繞 / 非循環 clamp）後調 `my.previewImage`，成功回寫 `model-value` 並拋 `change` | `index?: number` |
| close | 關閉（端差異：無原生關閉 API，置 `model-value = -1` 並拋 `close`） | — |

## 插槽

| 插槽名 | 說明 |
| --- | --- |
| default | 觸發器包裹位（點選邏輯由使用方綁定，元件不攔截） |
