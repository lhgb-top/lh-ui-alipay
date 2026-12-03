---
'@lh-ui/alipay': patch
---

补齐 93 个组件页的九语言译本（文档站九语言内容完整里程碑）：
- docs/{en,zh-TW,ja,ko,es,ar,fr,ru}/components/ 下全部 93 个组件页共 744 页，
  按根级 docs/i18n/glossary.md 术语表与各语言既有 guide/button/card 译本文风翻译；
  H1 统一取自 docs/.vitepress/data/component-labels.ts 的九语言标签值；
- 代码块/HTML 模拟块内的意境词（水墨/丹青/青花瓷/松花绿/藤黄/朱砂等）按术语表
  保留中文原词（en/ja/ko/zh-TW）或中文+括注（es/ar/fr/ru），格式串与 API 真实
  默认值串（`确定`/`取消`/`至`/`复制`）逐字保留；支付宝平台专名（AXML/ACSS/SJS、
  `my.*`、`a:if` 等）不译；
- 至此 93 个组件页在九语言下全部齐备，语言切换不再触发回退/404 兜底。
