# 与 vue3 / uniapp 的差异

lh-ui-alipay 与 vue3 端（lh-ui-plus）、uniapp 端共享同一套契约真源（share 的
`core/<name>/types.ts`）与同一份 SCSS 样式源，**API 命名、BEM 类名、令牌完全对齐**；
差异全部来自小程序原生运行时与 Vue 运行时的边界。迁移组件时按本页逐条对照。

## 组件模型

| 维度 | vue3 / uniapp | alipay |
| --- | --- | --- |
| 渲染载体 | Vue 组件 / uni SFC | 原生 `Component` 构造器 + AXML/ACSS/SJS |
| 组件注册 | 全局 / 局部 import | 页面 json 的 `usingComponents` 显式声明（天然按需） |
| 模板语法 | Vue 模板 | AXML（`a:if` / `a:for`） |
| 复杂 class 计算 | computed | observers 算好放 data，或 SJS 内联 |

## 数据与事件

- **没有 v-model**：表单组件一律显式受控——`value` 属性传入 + `onChange` 事件回写，
  由使用方持有状态（见各组件示例的 `Page({ data })` 配套代码）。
- **事件命名与 vue3 对齐**：事件名 `click` / `change` / `close` 等（组件内
  `triggerEvent` 发出，`detail` 携带回调参数）；AXML 绑定写法为 `on + 首字母大写`
  （`onClick` / `onChange` / `onClose`）。
- **没有 provide/inject**：全局配置（size / zIndex / locale / theme）走
  [ConfigProvider](/components/config-provider) 的 JS 模块单例（`setLhConfig` /
  `getLhConfig`），在 `app.ts` 启动时设置一次。

## 样式

- **ACSS 是 CSS 子集**：share 样式源经构建期净化——`:root`→`page`、暗色
  `[data-theme='dark']`→`page.dark`、H5-only 规则（`:hover` / `:focus` /
  `::placeholder` / `@media prefers-*`）直接删除、逻辑属性（margin-inline-start 等）
  等值替换为物理属性、`:not()` 与通配符映射或剥离。净化由 CI 门禁
  `verify:acss` 硬卡。
- **px 直出**：与 uniapp 的 D-1 决策一致，不使用 rpx（需要 rpx 请自行换算）。
- **颜色一律 `var(--lh-*, fallback)`**：主题令牌由 `src/theme/index.acss`
  （使用方 app.acss `@import`）注入，暗色沿 `page.dark` 或 ConfigProvider
  包装的 `.dark` 类级联。
- **图标是 iconfont 字体**（base64 内嵌），不是 svg——小程序不支持 `<svg>`。

## 行为差异点

- **全局配置的生效时机**：组件在计算 class 时读取全局 size 兜底；已挂载实例在
  自身属性变化时才重算。`app.ts` 启动时一次性 `setLhConfig` 的用法没有感知；
  运行中动态改全局配置、期望存量实例立即生效的场景，请触发一次属性更新或重建节点。
- **弹层类组件**（Dialog 等）的滚动穿透用 `catchTouchMove` 拦截；无 `position: fixed`
  父级连锁问题，但 ESC 关闭等桌面交互不生效。
- **支付宝开放能力**：Button 透传 `open-type`（getAuthorize / share 等），回调统一经
  `onGetAuthorize` / `onError` 透传为 `opentypeevent` 事件（detail 形态随平台）——
  vue3 端不存在该属性。

## 与 wxapp 端的平台差异（本仓翻译自 wxapp，登记于此）

本仓组件 props / 事件 / 类名与 wxapp 完全一致，差异只在支付宝运行时：

| 维度 | wxapp（微信） | alipay（支付宝） |
| --- | --- | --- |
| 模板指令 | `wx:if` / `wx:for` | `a:if` / `a:for` |
| 事件绑定 | `bindtap` / `onClick` | `onTap` / `onClick`（`catchtap`→`catchTap`） |
| 宿主虚拟化 | 布局家族 json 声明 `virtualHost: true` | 支付宝无此机制，宿主为真实节点；flex 不受影响，CSS Grid 栅格以宿主节点为子项（IDE 实测为准） |
| 图片预览 | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: 下标 })`，lh-image 已转换 |
| Button 开放能力 | `open-type="getUserInfo"` 等微信能力 | 支付宝 `open-type="getAuthorize"` + `onGetAuthorize` 授权流 |
| 全局 API | `wx.*` | `my.*` |

> 以上条目中，栅格（Grid）定位与 `mini_npm` 构建链条目属于**待支付宝开发者工具实测
> 回填**项（计划 R1 / R3），实测结论回填至本文与 `AGENTS.md` 五。
