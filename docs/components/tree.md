# Tree 树形控件

数据驱动的树：展开 / 选中 / 勾选全部由键集合驱动（`expanded-keys` / `selected-keys` /
`checked-keys`），勾选级联（后代 + 祖先回溯）由 share core 纯函数承载。

> 端上登记：展开箭头为 ▸ 字符 + `--expanded` 旋转类；勾选框是纯 CSS 元素
> （`__checkbox` 的 `::after` 伪元素绘勾 / 半选横杠）。懒加载（load 回调）、
> 虚拟滚动与键盘导航端上不支持（properties 不能传函数 / 无键盘事件）；
> 长列表由 `max-height` + scroll-view 兜底。

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">部门 A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">研发组</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">前端</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">后端</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: '部门 A',
        children: [
          { key: '1-1', label: '研发组', children: [{ key: '1-1-1', label: '前端' }] },
          { key: '1-2', label: '产品组' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

点按节点本体同时触发展开与选中（`expand-on-click-node` 控制展开部分，
默认 true）；点箭头仅切换展开。受控模式传 `expanded-keys` / `selected-keys` /
`checked-keys` 数组，否则走组件内部态（`default-*` 为初始值）。

## 勾选与父子不联动

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

默认父子联动（半选由 CSS 伪元素绘横杠）；`check-strictly` 下每项独立二态。

## 滚动容器

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

设置 `max-height` 后渲染 scroll-view 纵向滚动兜底长列表。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 树数据（key / label / children / disabled / isLeaf?；isLeaf 不传时按 children 有无推断叶子态） | array | `[]` |
| show-checkbox | 是否显示勾选框 | boolean | `false` |
| multiple | 是否多选（false 时点选互斥） | boolean | `false` |
| expand-on-click-node | 点按节点本体是否触发展开 | boolean | `true` |
| default-expanded-keys | 初始展开键（非受控） | array | `[]` |
| expanded-keys | 展开键（传数组受控） | array | — |
| default-selected-keys | 初始选中键 | array | `[]` |
| selected-keys | 选中键（传数组受控） | array | — |
| default-checked-keys | 初始勾选键 | array | `[]` |
| checked-keys | 勾选键（传数组受控） | array | — |
| check-strictly | 父子不联动 | boolean | `false` |
| disabled | 整树禁用 | boolean | `false` |
| max-height | 容器最大高度（数字补 px；设置时启用 scroll-view） | number / string | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onExpand | 展开切换 | `{ key, expanded, expandedKeys }` |
| onSelect | 选中切换 | `{ key, node, selectedKeys }` |
| onCheck | 勾选切换 | `{ key, node, checkedKeys }` |
