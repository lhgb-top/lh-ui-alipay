# Dropdown 下拉菜单

数据驱动菜单（`items` prop），点按触发器受控展开，菜单项点按发 `command` 事件。

> 端上适配：菜单定位为 placement 预设 class（纯 CSS），无 DOM 测量；
> 层外拦截层为结构性元素（内联 fixed 定位），share 无对应 BEM 类。
> hover 触发与 showAfter/hideAfter 延迟为鼠标语义，端上忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">点我展开菜单</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">新建文件</div>
      <div class="lh-dropdown__item">导入文件</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">保存</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>点我展开菜单</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: '新建文件', command: 'new' },
      { label: '导入文件', command: 'import' },
      { label: '保存', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| items | 菜单项（label / command / disabled / divided） | array | `[]` |
| placement | 弹出位置（top / bottom / left / right 及 -start/-end） | string | `bottom-start` |
| trigger | 触发方式（仅 click 端上有效） | string | `click` |
| disabled | 触发器禁用 | boolean | `false` |
| hide-on-click | 点菜单项后关闭 | boolean | `true` |
| max-height | 菜单最大高度 | number / string | — |
| popper-class | 弹层自定义类 | string | — |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onCommand | 菜单项点按 | `{ command, item, index }` |
| onClose | 关闭 | — |
