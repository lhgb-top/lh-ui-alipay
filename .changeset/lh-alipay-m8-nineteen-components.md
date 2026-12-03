---
'@lh-ui/alipay': minor
---

新增 19 个组件（M8 组件补齐批，2026-11-14；全部移植自 wxapp 同名实现、消费 share core 纯函数）：

- 基础：text、link、result、skeleton-item
- 导航子组件：step、tab-pane、timeline-item、breadcrumb-item、menu-item、sub-menu、dropdown-item、collapse-item
- 表单增强：autocomplete、input-tag、mentions、color-picker、tree-select
- 基建与数据：root-portal、chart

平台适配登记（AGENTS.md「五」，IDE 实测后回填）：

- **子组件 relations → 声明式 props**（step / tab-pane / timeline-item / breadcrumb-item /
  menu-item / sub-menu / dropdown-item / collapse-item）：wxapp 的容器联动走 parent
  relations（位置参数下发 / 事件上抛）；支付宝端容器为 items 数据驱动单组件（无
  relations 注册面），八个子组件改为独立声明式组件——位置 / 活跃 / 展开态由使用方
  直接下发，点击 / 切换直接发事件交使用方回写容器；indexPath 祖先链与 step 的
  offsetTop 上报不交付（无 relations 通道）。
- **sub-menu 仅纵向内联形态**：横向 / 折叠态飞出面板（root-portal + popper）由容器
  lh-menu 的数据驱动 popper 面板承担；嵌套 sub-menu 不接入（wxapp 同款暂缓）。
- **root-portal 恒为页内 fixed 兜底**：支付宝无原生 root-portal 标签，不脱离页面树，
  层级靠 utils/overlay 的 nextLhZIndex（自 2000 递增，wxapp 同口径）分配；容器样式
  全量走 logic 层内联 style（share 无样式源，结构性元素不自造 class），无 acss 产物。
- **自管显隐浮层（autocomplete / mentions / color-picker / tree-select）不经
  root-portal**：与本仓 dropdown / select 浮层先例一致，面板在组件树内以内联 fixed
  style 定位 + 透明遮罩 + SelectorQuery 测量 + share popper 纯数学（AGENTS 五.8
  口径），测量失败静默降级（保持隐藏占位 / 收起面板）；tree-select 内嵌 lh-tree
  （json usingComponents 组合，AGENTS 固定形态例外第二款）。
- **update:model-value → change**：wxapp 的事件名带连字符 + 冒号，无法在 AXML 以
  onXxx 驼峰绑定；autocomplete / input-tag / mentions / color-picker / tree-select
  的回写统一由 change 事件承载（同本仓 select / slider 先例）。
- **text / link 文本装饰内联化**：view 无文本装饰渲染能力，underline / 省略修饰经
  logic 层内联 style 落到 `<text>` 内容节点（wxapp 为 COMPONENT_WXSS_PATCHES 类
  规则；本仓按 AGENTS「AXML 类名纪律」不引补丁机制）；text 复制走 my.setClipboard。
- **chart canvas 适配**：Path2D 不使用（支付宝 canvas 2d 上下文支持度未实测，R3），
  几何 path 字符串由 render.ts 的 tracePath 解析成 ctx 指令直绘（M/L/C/H/V/h/v/Z
  子集）；setLineDash 不支持时入场动画降级 globalAlpha 淡入；`wx.nextTick` →
  `setTimeout(0)`；DPR 取 my.getSystemInfoSync().pixelRatio；主题探针 view 的
  computedStyle 解析 `var(--lh-chart-*)` 令牌（失败回退同源色板，支持度列 R3）；
  --lh-chart-bar-radius 柱体圆角 v1 不绘制（与 wxapp 同登记）。

构建管线（本仓端专属扩展，wxapp 侧已有同款别名）：

- `build-styles.mjs` SCSS_NAME_ALIASES 增 timeline-item / skeleton-item /
  breadcrumb-item / step / tab-pane / menu-item / sub-menu / dropdown-item /
  collapse-item → 父级 scss 别名（对齐 wxapp M-w6~M-w12；uniapp 子组件走 SFC
  `<style src>` 无需别名）；端专属补丁机制不引入（结构性元素走内联 style）。
- `build-docs-styles.mjs` 无 acss 产物组件自然跳过（此前缺产物直接报错；
  lh-root-portal 为纯内联样式形态）。
- 新增 `src/utils/overlay.ts`（nextLhZIndex / resetLhZIndex，对齐 wxapp）。

测试与文档：

- 每组件独立 spec（tests/components/ 79 个），registry 的 FACTORIES / LOGIC_DEFAULTS
  表同步登记 19 行（properties 默认值逐键比对）
- docs 站 19 个组件页 + 侧边栏分组登记（含子组件归组：基础 / 布局 / 数据展示 /
  表单 / 导航 / 反馈）
- demo 工程 19 个新页面（app.json + 首页导航同步）
