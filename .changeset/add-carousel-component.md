---
'@lh-ui/alipay': minor
---

新增 Carousel 轮播组件（新组件族批次 1 收尾，wxapp 结构翻译）：原生 `swiper`
封装（不手写手势），autoplay / interval / circular 映射 + change 回发统一收口，
自绘 dots（bottom / overlay 两位置）；页序数学消费
`@lh-ui/share/lib/core/carousel/logic`。平台差异登记：AXML 无作用域插槽，页内容
由使用方在默认插槽直写原生 swiper-item（透传形态），页数经 count 传入供自绘
dots；show-arrow 为 web 桌面端形态本端不渲染；swiper 原生事件走驼峰 onChange。
附 demo 页（miniapp/pages/carousel）、docs 页 + 侧边栏条目、logic 单测与
registry 反向登记（FACTORIES + LOGIC_DEFAULTS 双表）。
