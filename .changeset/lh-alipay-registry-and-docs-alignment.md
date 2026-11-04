---
'@lh-ui/alipay': patch
---

检查完善与 docs 颗粒度对齐：

- registry 契约修正：`src/index.ts` 导出常量由 `LH_WXAPP_*` 改为
  `LH_ALIPAY_COMPONENTS / LH_ALIPAY_HOSTS / LH_ALIPAY_VERSION`（对齐 AGENTS.md
  红线 7，修复 registry 契约测试的导入断裂），版本号同步 package.json 0.1.0
- lh-dialog：z-index 未设置时兜底读取全局配置 `getLhConfig().zIndex`
  （与 button/avatar 的 size 兜底同款，对齐 uniapp nextZIndex 语义）
- demo 修复：首页跳转 `wx.navigateTo` → `my.navigateTo`；image 演示标题
  wx.previewImage → my.previewImage
- docs 对齐组件契约粒度：补 9 处缺失的 Slots 表（button / checkbox / radio /
  space / tag / config-provider / divider / grid 的 row+col）；card 删除虚构的
  header 具名插槽；layout 补登 header/main/footer/aside 的 extra-class 属性；
  dialog position、tag/radio type、switch/input size 等补全真实枚举值；
  badge value 默认值对齐 LH_BADGE_DEFAULTS
- registry 测试补 4 个布局壳 extra-class 默认值断言
