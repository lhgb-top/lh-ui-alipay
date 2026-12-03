# Progress 進度條

線性進度條：軌道 + 已填充段 + 百分比文字，顏色 / 狀態 / 線寬可配。

> 端上適配：`type="circle"` 走 **canvas 2d 實繪**（底環 + 進度弧，dpr 收斂邏輯座標；
> 老基礎庫無 canvas 2d node 時靜默跳過）。canvas `strokeStyle` 不解析 `var(--lh-*)`——
> `color` 顯式色優先，未設定按 status 取亮色 token fallback 常數，**暗色模式弧色不隨
> `.dark` 切換**（需暗色請顯式傳 color）。`color` 僅接受字串（AXML 不能綁函式），
> 函式形態與 `format` 自訂文案端上不支援，文字固定走百分比取整。

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

百分比經 share `clampPercent` 鉗制到 0-100；`percentage` 達 100 時狀態自動推導為 `success`。

## 自訂顏色與狀態

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

`color` 字串優先於狀態色；`status` 顯式指定時不再走 100 自動 success 推導。

## 線寬與隱藏文字

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| percentage | 進度百分比（0-100，鉗制） | number | `0` |
| type | 型別（line / circle，circle 為 canvas 2d 實繪） | string | `line` |
| status | 狀態（normal / success / warning / exception；100 自動 success） | string | `normal` |
| color | 進度條顏色（字串，不支援函式） | string | — |
| stroke-width | 線條寬度（line 形態為高度 px） | number | `6` |
| width | circle 畫布寬度（line 形態不消費，保留對齊 API） | number | `126` |
| show-text | 是否顯示百分比文字 | boolean | `true` |

## Events

元件為純展示型，無輸出事件。
