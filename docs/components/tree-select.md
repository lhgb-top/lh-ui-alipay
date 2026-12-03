# TreeSelect 树选择器

触发器 + 内嵌 lh-tree 面板的树选择器（TDesign / Ant Design Mini 均提供）。

> 端上适配：share core 没有 tree-select 模块，与 wxapp / uniapp 端同构（树的全部
> 纯逻辑在 lh-tree 里消费 core/tree 纯函数，本组件零拷贝，内嵌 lh-tree 经 json
> usingComponents 相对路径组合）；面板在组件树内以内联 fixed style 定位（无
> root-portal）+ SelectorQuery 度量 + share popper 纯数学（宽度跟随触发器）；面板
> a:if 控制：每次打开树重新挂载，以当前值作为 default-*-keys 初值（端内树为非受控
> 态，open 重建即回显口径）。单选点节点即选中并关闭；多选勾选走 checkbox（父子
> 级联）。wxapp 的 update:model-value 事件端上以 change 承载。

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">华东 / 浙江</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="选择地区"
  onChange="onChange"
></lh-tree-select>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 树数据（key / label / children / disabled） | array | `[]` |
| model-value | 当前值（单选 string / 多选 string[]） | string / string[] | `null` |
| multiple | 多选（显示勾选框，父子级联） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| placeholder | 占位文本 | string | `''` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 选中变化 | `{ value }` |
