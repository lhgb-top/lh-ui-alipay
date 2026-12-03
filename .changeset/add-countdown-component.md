---
'@lh-ui/alipay': minor
---

新增 Countdown 倒计时组件（新组件族批次 3 打样，share 先行的全血脉首件在本端的落地）：
墙钟差值驱动（后台切换不漂移），受控直显（model-value，不自驱动）与非受控自走
（time + auto-start）双模式；格式化令牌 `DD/HH/mm/ss/S`；纯逻辑消费
`@lh-ui/share/lib/core/countdown/logic`，样式来自 share `styles/countdown` 净化产物。
回写事件按本仓口径统一走 change（update:model-value 无法在 AXML 驼峰绑定）。
附 demo 页（app.json 已登记）、docs 页 + 侧边栏条目、registry 工厂/默认值映射、
契约测试（748 tests 全绿）。
