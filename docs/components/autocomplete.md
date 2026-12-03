# Autocomplete 自动补全输入框

输入即过滤的自动补全输入框（Ant Design Mini / TDesign 均提供）。

> 端上适配：建议面板在组件树内以内联 fixed style 定位（无 root-portal，同本仓
> 浮层先例）+ 页内透明遮罩；定位为 SelectorQuery 测量 + share popper 纯数学
> （AGENTS 五.8 浮层口径），测量失败时面板保持隐藏占位；选中回填 label，
> change 提交 value（share 契约）。键盘导航（上下高亮 / Esc / Enter）不接入：
> MP input 无按键事件。wxapp 的 update:model-value 事件端上以 change 承载
> （连字符 + 冒号无法在 AXML 绑定）。

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="输入北 / 上试试" readonly />
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入过滤"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前值（输入态即查询串；选中后为选项 value） | string | `''` |
| options | 选项（label 展示与输入回填，value 提交；可 disabled） | array | `[]` |
| case-sensitive | 过滤大小写敏感 | boolean | `false` |
| trim | 过滤前 trim 查询串 | boolean | `true` |
| placeholder | 占位符 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| open-on-focus | 聚焦即展开建议面板 | boolean | `true` |
| placement | 弹出方位 | string | `bottom` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 输入 / 选中回写 | `{ value }` |
| onSelect | 选中选项 | `{ value, option }` |
| onVisibleChange | 面板显隐 | `{ visible }` |
| onFocus | 输入框聚焦 | `{}` |
