# DatePicker 日期選擇器

用於選擇日期或日期區間。值的形態是按 format 格式化的**字串**（properties 不能
承載 Date）：單選 `yyyy-MM-dd`，range 為 `start ~ end`，雙向轉換走 share
parseDate / formatDate。

> 顯隱受控：元件本身不持有 `visible`，點選觸發器 / 遮罩 / 取消只發事件。
> 面板 fixed 置中彈出（無 popper 測量），遮罩與面板 catchTouchMove 攔截滾動穿透。
> 年月導覽 / 視圖切換（日 → 月 → 年）/ range 拾取半程是元件內部狀態，不對外暴露。
> mode=date 點選日期即出值；datetime 需確認按鈕（合併面板時間分量）。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026年 11月</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">日</span>
          <span class="lh-date-picker-panel__weekday">一</span>
          <span class="lh-date-picker-panel__weekday">二</span>
          <span class="lh-date-picker-panel__weekday">三</span>
          <span class="lh-date-picker-panel__weekday">四</span>
          <span class="lh-date-picker-panel__weekday">五</span>
          <span class="lh-date-picker-panel__weekday">六</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">取消</span>
          <span class="lh-date-picker-panel__btn">確定</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="请选择日期"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## 區間選擇

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

range 的 value 為 `2026-11-01 ~ 2026-11-05` 形態；第一次點選進半程高亮，
第二次點選歸一（start ≤ end）後出值。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否顯示面板（受控） | boolean | `false` |
| value | 綁定值（按 format 格式化的字串；range 為 `start ~ end`） | string | — |
| mode | 選擇模式（date / datetime / month / year / range） | string | `date` |
| size | 尺寸（small / medium / large） | string | `medium` |
| disabled | 是否停用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `false` |
| placeholder | 佔位文案（未傳取語言包「請選擇日期」） | string | — |
| format | 格式化串（token yyyy / MM / dd / HH / mm / ss；未傳按 mode 推導） | string | — |
| first-day-of-week | 一週起始（0=週日 … 6=週六） | number | `0` |
| min-date | 可選下限（與 value 同格式） | string | — |
| max-date | 可選上限（與 value 同格式） | string | — |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 值變化（點選日期 / 清空） | `{ value }` |
| onConfirm | 確認按鈕點按 | `{ value }` |
| onClear | 清空按鈕點按 | — |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onClose | 關閉（遮罩 / 取消） | `{ reason }`（maskClick / cancel） |
