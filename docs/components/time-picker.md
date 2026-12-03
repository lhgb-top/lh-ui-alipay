# TimePicker 时间选择器

用于选择时间。值的形态是按 format 格式化的时间**字符串**（如 `09:30:00`），
双向转换走 share parseTime / formatTime。

> 显隐受控：组件本身不持有 `visible`，点按触发器 / 遮罩 / 取消只发事件。
> 端上无滚轮选择器原生语义：时间列以点按列表呈现——点击列项即时发 `change`，
> `confirm` 再发最终值；列数由 format 中出现的 HH / mm / ss token 决定。
> share 的 isRange（时间段选择）与禁用回调函数契约端上不暴露；范围选择由两个
> time-picker 组合实现。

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
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">时</span></div>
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
          <span>确定</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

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

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否显示面板（受控） | boolean | `false` |
| value | 绑定值（按 format 格式化的时间字符串） | string | — |
| format | 格式化串（出现的 HH / mm / ss token 决定面板列） | string | `HH:mm:ss` |
| size | 尺寸（small / medium / large） | string | `medium` |
| disabled | 是否禁用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `false` |
| placeholder | 占位文案（未传取语言包「请选择时间」） | string | — |
| hour-step | 小时步长 | number | `1` |
| minute-step | 分钟步长 | number | `1` |
| second-step | 秒步长 | number | `1` |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 列项点按（实时选中） / 清空 | `{ value }` |
| onConfirm | 确认按钮点按（面板当前选中） | `{ value }` |
| onClear | 清空按钮点按 | — |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onClose | 关闭（遮罩 / 取消） | `{ reason }`（maskClick / cancel） |
