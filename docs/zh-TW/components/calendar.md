# Calendar 日曆面板

日曆檢視，支援單選 / 區間 / 多選三種選擇模式。值的形態為**字串**：
single → `yyyy-MM-dd`；range → `start ~ end`；multiple → 逗號分隔的多個日期。

> 預設面板模式直接平鋪（visible 預設 true）；input 模式下面板 absolute 於輸入框
> 下方，顯隱受 `visible` 控制。
> 年月導覽 / range 拾取半程是元件內部狀態，不對外暴露。
> min-date / max-date 構成可選範圍（反序區間由 share normalizeCalendarSpan 歸一）。

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">2026年 11月</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">今天</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">日</span>
        <span class="lh-calendar__weekday">一</span>
        <span class="lh-calendar__weekday">二</span>
        <span class="lh-calendar__weekday">三</span>
        <span class="lh-calendar__weekday">四</span>
        <span class="lh-calendar__weekday">五</span>
        <span class="lh-calendar__weekday">六</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## 區間選擇

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

range 的 value 為 `2026-11-01 ~ 2026-11-05` 形態；第一次點選進半程高亮，
第二次點選歸一後出值。

## 輸入框模式

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 綁定值（字串形態，見文件標頭契約） | string | — |
| selection | 選擇模式（single / range / multiple） | string | `single` |
| min-date | 可選下限（`yyyy-MM-dd`） | string | — |
| max-date | 可選上限（`yyyy-MM-dd`） | string | — |
| first-day-of-week | 一週起始（0=週日 … 6=週六） | number | `0` |
| input-mode | 輸入框觸發模式 | boolean | `false` |
| visible | 是否顯示面板（input 模式下受控） | boolean | `true` |
| z-index | 層級（input 模式面板用，未設定走全域設定） | number | 全域設定 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 選擇結果變化 | `{ value }` |
| onSelect | 點選日期 | `{ value, year, month, day }` |
| onVisibleChange | 顯隱變化（input 模式） | `{ visible }` |
