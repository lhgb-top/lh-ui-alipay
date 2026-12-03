---
'@lh-ui/alipay': minor
---

新增 ImagePreview 图片预览组件（新组件族批次 2）：降级为原生 API 薄壳——
组件不渲染遮罩 / 图片层 / 手势区（web 三端为 portal + 手势自绘，小程序端
不可用），缩放与滑动免费获得自 `my.previewImage` 原生能力；本体只承载
default slot（触发器包裹位）+ open / close 方法。props 与六端契约对齐：
images / model-value（默认 -1，LH_IMAGE_PREVIEW_CLOSED 哨兵）/ loop /
show-index / swipe-duration / close-on-press-overlay / show-close /
min-zoom / max-zoom（后六项为占位属性——对齐 API 面，原生预览不消费，
登记不生效，默认值仍与 share LH_IMAGE_PREVIEW_DEFAULTS 逐键一致防漂移）。
下标换算真源在 share core（resolveImagePreviewIndex 归一：loop 取模回绕 /
非循环钳制），logic 层 buildOpenParams 纯函数供单测，my.previewImage 仅在
组件方法层调用（平台差异登记：支付宝 current 为 urls 下标而非微信的 URL
字符串）。事件：change（open 成功后回写 model-value 并抛出，detail
{ index }）/ close（close() 抛出，detail {}）；端差异：支付宝无关闭原生
预览的编程接口，close() 只置 model-value = -1 并抛事件，success / fail
回调触发时机以开发者工具实测为准（R3）。附 demo 页
（miniapp/pages/image-preview）+ docs 页 + 侧边栏条目 + registry 三重登记

- 24 例测试。
