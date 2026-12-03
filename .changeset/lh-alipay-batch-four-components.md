---
'@lh-ui/alipay': minor
---

新增五件组件（新组件族批次 4，直接消费 share core 批次 4 纯函数）：

- **Navbar 顶部导航栏**：title / left-text+left-icon / right-text+right-icon /
  bordered（默认 true）/ fixed / placeholder（默认跟随 fixed，三态语义：
  小程序 Boolean property 无 undefined 形态，声明 `type: null`），
  事件 left-click / right-click（AXML 驼峰绑定 onLeftClick / onRightClick）；
  左右区渲染判定、类名与 aria 走 share core/navbar，纯图标左侧按钮读屏走
  locales「返回」兜底。
- **Tabbar 底部标签栏**：model-value（激活下标受控，越界钳制）/ items
  （icon / activeIcon / badge 99+ / dot 圆点 / disabled）/ fixed /
  placeholder / safe-area-inset-bottom（默认全 true）；事件 select
  （AXML 可绑定的等价回写通道，detail { index }）+ update:modelValue
  （保六端契约，带冒号事件名 AXML 不可绑定——本仓既有登记）。
- **ActionSheet 动作面板**：model-value（显隐受控）/ items（相邻同 group
  划组、disabled、color danger 修饰 / 其他值内联色）/ title /
  cancel-text（三态：未传取 locales 兜底、空串隐藏）/ close-on-click-mask /
  safe-area-inset-bottom；事件 select（detail { index, name }）/ cancel /
  update:modelValue（detail { visible }）。遮罩为结构性元素走内联 fixed
  style + `--lh-bg-color-overlay` 令牌（share 样式只画面板本体，
  AGENTS 五：不自造类），catchTouchMove 拦截滚动穿透。
- **NoticeBar 公告栏**：text（`\n` 多行逐条轮换）/ mode（roll / none）/
  speed / delay / closeable / left-icon；事件 close（端内一次性隐藏）/
  replay（每轮重播 + 多行轮换信号）+ selectComponent 可调 replay()。
  滚动几何（溢出判定 / 时长换算 / 复制份数）为 share 纯函数，端上以
  setData 帧步进（≈30fps）驱动 translateX「右沿进 → 左沿出」，复制态
  经 setData 回调确认渲染后重测内容宽；测量任一环节失败静默降级静态展示。
- **Barcode 条形码**：value / type（CODE128 / EAN13）/ height / margin /
  color / bg-color / show-text；canvas 2d 形态对齐 lh-qrcode
  （SelectorQuery node 通路 + dpr + ctx.scale），画布宽取根容器实测宽
  （失败回退 modules × 2 定宽），可读数字为独立 `<text>` 节点；
  EAN13 12 位补校验位、13 位校验失败 / CODE128 非 ASCII 走 try/catch
  守卫降级空态（console.warn + 清屏）；canvas fillStyle 不解析
  `var(--lh-*)`，未传色走与亮色令牌同源的兜底常量。

每件附 demo 页（miniapp/pages）、docs 页 + 侧边栏条目、registry 三重
登记（LH_ALIPAY_COMPONENTS + FACTORIES + LOGIC_DEFAULTS）与 logic /
Component 调度单测（navbar 11 / tabbar 14 / action-sheet 16 /
notice-bar 17 / barcode 15 例）。
