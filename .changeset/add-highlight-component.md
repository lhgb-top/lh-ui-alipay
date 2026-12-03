---
'@lh-ui/alipay': minor
---

新增 `lh-highlight` 组件：按关键词把内容切分为普通文本与命中段交替的 `segments`（logic 层 `createLhHighlightViewState` 预算，AXML 无函数调用），命中段为带 `lh-highlight__mark` 类名的 `text` 节点，普通段为纯 `text` 节点。支持单 / 多关键词（`keywords` 字符串或数组形态、同位置最长匹配）、大小写归一 / 敏感（`case-sensitive`）、内容截断（`max-length` 先截断再切分）、命中段自定义类名 / 样式透传（`highlight-class` / `highlight-style`）与 aria 无障碍标签（`highlight-label`，默认内容前 40 字摘要）；整段无命中时根类名追加 `--plain`。纯展示组件，无事件。切分 / 类名 / 无障碍逻辑消费 `@lh-ui/share` core/highlight 纯函数（cjs lib 产物），无平台特化。含 demo 页（pages/highlight）+ docs 页 + 注册表三重登记 + 16 例测试。
