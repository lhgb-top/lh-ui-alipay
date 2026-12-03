# Ellipsis 文本省略

文本省略：多行 CSS `line-clamp` 优先（行数由 `--lh-ellipsis-rows` CSS 变量驱动），
`position="middle"` 走 JS 截断（`truncateMiddle`，全端一致）。服务展开/收起、
中段省略与自定义 action 场景（单行纯省略仍用 Text 组件的 ellipsis）。

> **平台差异（登记）**：本端无平台特化——end 位置走 ACSS 支持的
> `-webkit-line-clamp`，middle 位置走 share core 的 `truncateMiddle` JS 截断；
> 截断与状态换算全部复用 share core 纯函数。

## 基础用法

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## 受控展开

`expanded` 属性传入即受控；`change` 事件在每次 action 点击时触发，
使用方可据此回写 `expanded`：

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **事件绑定差异（登记）**：支付宝自定义组件事件绑定属性为
> `onChange` / `onClickaction`（`on` + 驼峰事件名，而非微信的 `bind:change`）；
> 参数取 `e.detail.expanded`。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文本内容 | `string` | `''` |
| rows | 折叠时可见行数（>= 1；非法值归一为 1） | `number` | `1` |
| expandable | 渲染展开 / 收起 action | `boolean` | `false` |
| expanded | 展开态（受控；不传则内部自管） | `boolean` | — |
| action-text | action 文案（未传走 i18n ellipsis.expand / collapse） | `string` | `''` |
| position | 截断位置：end 走 CSS line-clamp；middle 走单行 JS 截断 | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | 无障碍标签（未传取内容前 40 字摘要） | `string` | `''` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| change | 展开态变化（每次 action 点击） | `{ expanded: boolean }` |
| clickaction | action 点击（与 change 同时触发） | `{}` |

## 无障碍

action 为独立 `text` 节点（`aria-role="button"`），`aria-expanded` 随展开态同步；
根节点 `aria-role="text"` + `aria-label` 默认取内容前 40 字摘要。
