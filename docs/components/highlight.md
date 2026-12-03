# Highlight 文本高亮

文本高亮：按关键词把内容切成普通文本与命中段交替的 `segments`（logic 层预算，
AXML 无法调函数），命中段为带 `lh-highlight__mark` 类名的 `text` 节点，
普通段为纯 `text` 节点。支持多关键词、大小写归一 / 敏感、内容截断与
自定义命中样式（与 web 三端 `<mark>` 视觉零分叉）。

> **平台差异（登记）**：本端无平台特化——切分 / 类名 / 无障碍标签全部复用
> share core 的 `splitByKeywords` / `getHighlightClassNames` / `getHighlightAria`
> 纯函数；命中段由 `text` 段循环渲染（web 三端用 `<mark>`）。

## 基础用法

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## 多关键词

`keywords` 支持数组形态；同位置多关键词命中时取最长匹配：

```xml
<lh-highlight content="{{longText}}" keywords="{{['双血脉', '八仓齐发']}}" />
```

## 大小写敏感

默认大小写归一（命中段原样输出源文本）；`case-sensitive` 开启后严格匹配：

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## 自定义命中样式

`highlight-class` / `highlight-style` 透传到命中段（追加在
`lh-highlight__mark` 类名之后）：

```xml
<lh-highlight
  content="{{longText}}"
  keywords="双血脉"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## 内容截断

`max-length`（>0）先截断内容并追加省略号，再切分（省略号位置稳定，
不因关键词分布漂移）：

```xml
<lh-highlight content="{{longText}}" keywords="八仓齐发" max-length="{{20}}" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文本内容 | `string` | `''` |
| keywords | 高亮关键词（字符串或数组） | `string \| string[]` | `[]` |
| case-sensitive | 大小写敏感（默认归一匹配） | `boolean` | `false` |
| highlight-class | 命中段自定义类名（追加到 `lh-highlight__mark`） | `string` | `''` |
| highlight-style | 命中段自定义内联样式 | `string` | `''` |
| max-length | 内容最大长度（>0 截断并追加省略号，再切分） | `number` | `null` |
| highlight-label | 无障碍标签（未传取内容前 40 字摘要） | `string` | `''` |

## 无事件

本组件为纯展示组件，不抛出事件。

## 无障碍

根节点 `aria-role="text"` + `aria-label` 默认取内容前 40 字摘要，
`highlight-label` 自定义优先；整段无命中时根类名追加 `--plain`（不加修饰）。
