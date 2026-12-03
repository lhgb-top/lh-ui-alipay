# Calendar 日历

日历视图，支持单选 / 区间 / 多选三种选择模式。值的形态为**字符串**：
single → `yyyy-MM-dd`；range → `start ~ end`；multiple → 逗号分隔的多个日期。

> 默认面板模式直接平铺（visible 默认 true）；input 模式下面板 absolute 于输入框
> 下方，显隐受 `visible` 控制。
> 年月导航 / range 拾取半程是组件内部状态，不对外暴露。
> min-date / max-date 构成可选范围（反序区间由 share normalizeCalendarSpan 归一）。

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
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## 区间选择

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

range 的 value 为 `2026-11-01 ~ 2026-11-05` 形态；第一次点击进半程高亮，
第二次点击归一后出值。

## 输入框模式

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

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 绑定值（字符串形态，见文件头契约） | string | — |
| selection | 选择模式（single / range / multiple） | string | `single` |
| min-date | 可选下限（`yyyy-MM-dd`） | string | — |
| max-date | 可选上限（`yyyy-MM-dd`） | string | — |
| first-day-of-week | 一周起始（0=周日 … 6=周六） | number | `0` |
| input-mode | 输入框触发模式 | boolean | `false` |
| visible | 是否显示面板（input 模式下受控） | boolean | `true` |
| z-index | 层级（input 模式面板用，未设置走全局配置） | number | 全局配置 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 选择结果变化 | `{ value }` |
| onSelect | 点击日期 | `{ value, year, month, day }` |
| onVisibleChange | 显隐变化（input 模式） | `{ visible }` |
