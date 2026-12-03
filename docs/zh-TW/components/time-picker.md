# TimePicker 時間選擇器

用於選擇時間。值的形態是按 format 格式化的時間**字串**（如 `09:30:00`），
雙向轉換走 share parseTime / formatTime。

> 顯隱受控：元件本身不持有 `visible`，點按觸發器 / 遮罩 / 取消只發事件。
> 端上無滾輪選擇器原生語義：時間列以點選列表呈現——點選列項即時發 `change`，
> `confirm` 再發最終值；列數由 format 中出現的 HH / mm / ss token 決定。
> share 的 isRange（時間段選擇）與停用回呼函式契約端上不暴露；範圍選擇由兩個
> time-picker 組合實作。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">時</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">分</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">秒</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>取消</span>
          <span>確定</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="请选择时间"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否顯示面板（受控） | boolean | `false` |
| value | 綁定值（按 format 格式化的時間字串） | string | — |
| format | 格式化串（出現的 HH / mm / ss token 決定面板列） | string | `HH:mm:ss` |
| size | 尺寸（small / medium / large） | string | `medium` |
| disabled | 是否停用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `false` |
| placeholder | 佔位文案（未傳取語言包「請選擇時間」） | string | — |
| hour-step | 小時步長 | number | `1` |
| minute-step | 分鐘步長 | number | `1` |
| second-step | 秒步長 | number | `1` |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 列項點選（即時選取） / 清空 | `{ value }` |
| onConfirm | 確認按鈕點選（面板當前選取） | `{ value }` |
| onClear | 清空按鈕點選 | — |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onClose | 關閉（遮罩 / 取消） | `{ reason }`（maskClick / cancel） |
