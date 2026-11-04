---
'@lh-ui/alipay': minor
---

首发 @lh-ui/alipay 0.1.0：支付宝小程序原生 UI 组件库（总纲 D24 / M8）。

- 组件（23）：button / icon / input / tag / checkbox / radio / switch / dialog /
  config-provider + 布局与基础（divider / space / row / col / layout / header /
  aside / main / footer）+ 数据展示（avatar / badge / card / empty / image）
- 命令式服务（2）：message / loading（挂载点组件模式）
- 结构翻译自 wxapp：WXML→AXML、wx.→my.、WXSS→ACSS 净化（三端同源管线），
  props 与事件命名与 vue3 / react / uniapp / wxapp 完全对齐
- 平台差异登记：virtualHost 缺失（布局家族真实宿主节点）、button 走 getAuthorize
  授权回调、my.previewImage 下标参数——以支付宝开发者工具实测为准
  （docs/guide/differences.md「与 wxapp 端的平台差异」）
- docs 站 5189（/lhui/alipay/）、demo 工程 miniapp/、registry 契约测试齐备
