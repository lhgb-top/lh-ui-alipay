# Select 选择器

下拉选择器。选项数据走 `options` prop；显隐受控（`visible` prop，与 lh-dropdown
同款）：点按触发器发 `visible-change`，由外层决定显隐。

> 端上无 hover / 键盘语义：方向键高亮链路不落图，选项点按直接选中。
> filterable 的过滤串为组件内部状态（选中后清空）。
> 无 DOM 测量与 popper 运行时：面板定位为 scss 预设（祖先相对定位 + 下拉绝对
> 定位），层外拦截层为结构性元素。多选 / 远程搜索端上不支持。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">上海</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">北京</div>
        <div class="lh-select__option lh-select__option--selected">上海</div>
        <div class="lh-select__option lh-select__option--disabled">广州</div>
        <div class="lh-select__option">深圳</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="请选择城市"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: '北京', value: 'beijing' },
      { label: '上海', value: 'shanghai' },
      { label: '广州', value: 'guangzhou', disabled: true },
      { label: '深圳', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前值（options[].value 之一；null / 未命中视为未选） | string / number / boolean | `null` |
| options | 选项数据（label / value / disabled） | array | `[]` |
| placeholder | 占位文案（未传取语言包「请选择」） | string | — |
| disabled | 是否禁用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `false` |
| filterable | 是否可过滤（触发器内输入按 label 过滤） | boolean | `false` |
| size | 尺寸（small / medium / large） | string | 全局配置 / `medium` |
| visible | 下拉面板是否展开（受控） | boolean | `false` |
| popper-class | 弹出层自定义类名 | string | — |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 选中选项 | `{ value, option, index }` |
| onClear | 清空按钮点按 | — |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onClose | 面板关闭（选项点按 / 遮罩点按） | — |
