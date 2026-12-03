# DatePicker 日期选择器

用于选择日期或日期区间。值的形态是按 format 格式化的**字符串**（properties 不能
承载 Date）：单选 `yyyy-MM-dd`，range 为 `start ~ end`，双向转换走 share
parseDate / formatDate。

> 显隐受控：组件本身不持有 `visible`，点按触发器 / 遮罩 / 取消只发事件。
> 面板 fixed 居中弹出（无 popper 测量），遮罩与面板 catchTouchMove 拦截滚动穿透。
> 年月导航 / 视图切换（日 → 月 → 年）/ range 拾取半程是组件内部状态，不对外暴露。
> mode=date 点选日期即出值；datetime 需确认按钮（合并面板时间分量）。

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
          <span class="lh-date-picker-panel__btn">确定</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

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

## 区间选择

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

range 的 value 为 `2026-11-01 ~ 2026-11-05` 形态；第一次点击进半程高亮，
第二次点击归一（start ≤ end）后出值。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否显示面板（受控） | boolean | `false` |
| value | 绑定值（按 format 格式化的字符串；range 为 `start ~ end`） | string | — |
| mode | 选择模式（date / datetime / month / year / range） | string | `date` |
| size | 尺寸（small / medium / large） | string | `medium` |
| disabled | 是否禁用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `false` |
| placeholder | 占位文案（未传取语言包「请选择日期」） | string | — |
| format | 格式化串（token yyyy / MM / dd / HH / mm / ss；未传按 mode 推导） | string | — |
| first-day-of-week | 一周起始（0=周日 … 6=周六） | number | `0` |
| min-date | 可选下限（与 value 同格式） | string | — |
| max-date | 可选上限（与 value 同格式） | string | — |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 值变化（点选日期 / 清空） | `{ value }` |
| onConfirm | 确认按钮点按 | `{ value }` |
| onClear | 清空按钮点按 | — |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onClose | 关闭（遮罩 / 取消） | `{ reason }`（maskClick / cancel） |
