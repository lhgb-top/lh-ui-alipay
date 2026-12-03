---
'@lh-ui/alipay': minor
---

新增 `lh-ellipsis` 组件：多行 CSS line-clamp（`--lh-ellipsis-rows` 变量）+ middle 位置 JS 截断（`truncateMiddle`），支持 expandable 展开/收起（受控 `expanded` 属性 / 非受控内部态）、自定义 action-text、i18n action 文案（lhlocale 语言包通路）与 aria 无障碍标签。事件 `change`（detail: { expanded }）与 `clickaction`，绑定属性为 `onChange` / `onClickaction`（支付宝 `on` + 驼峰事件名惯例）。截断与状态逻辑消费 `@lh-ui/share` core 纯函数（cjs lib 产物），无平台特化。含 demo 页（pages/ellipsis）+ docs 页 + 注册表三重登记 + 13 例测试。
