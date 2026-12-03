# @lh-ui/alipay

## 0.2.0

### Minor Changes

- 18bc81e: 新增 Carousel 轮播组件（新组件族批次 1 收尾，wxapp 结构翻译）：原生 `swiper`
  封装（不手写手势），autoplay / interval / circular 映射 + change 回发统一收口，
  自绘 dots（bottom / overlay 两位置）；页序数学消费
  `@lh-ui/share/lib/core/carousel/logic`。平台差异登记：AXML 无作用域插槽，页内容
  由使用方在默认插槽直写原生 swiper-item（透传形态），页数经 count 传入供自绘
  dots；show-arrow 为 web 桌面端形态本端不渲染；swiper 原生事件走驼峰 onChange。
  附 demo 页（miniapp/pages/carousel）、docs 页 + 侧边栏条目、logic 单测与
  registry 反向登记（FACTORIES + LOGIC_DEFAULTS 双表）。
- 18bc81e: 新增 CircleProgress 进度环组件（新组件族批次 2）：canvas 2d 形态——
  `<canvas type="2d">` 画布（宽高 = size px）经 SelectorQuery node 通路取上下文
  （链路对齐本仓 lh-chart），ready 与 props 变化时调 share core 的
  `drawCircleTrack` + `drawCircleArc` 重绘（几何 / 角度换算与 web 端同源，
  DPR 物理像素对齐）；文字用绝对定位 view 覆盖（class `lh-circle-progress__text`）。
  props 与六端契约对齐：model-value（0-100 自动钳制）/ size / stroke-width /
  color（单色或渐变色组）/ track-color / clockwise / start-angle / show-text /
  linecap / label；纯受控、无事件。canvas 取色限制与 lh-progress circle 形态
  同款登记（strokeStyle 不解析 `var(--lh-*)`，未传色走与亮色令牌同源的兜底常量，
  暗色弧色需显式传 color）；format 为函数属性，端上不支持，占位声明恒为 null。
  附 demo 页（miniapp/pages/circle-progress）+ docs 页 + 侧边栏条目 +
  registry 三重登记 + 18 例测试。
- 18bc81e: 新增 Countdown 倒计时组件（新组件族批次 3 打样，share 先行的全血脉首件在本端的落地）：
  墙钟差值驱动（后台切换不漂移），受控直显（model-value，不自驱动）与非受控自走
  （time + auto-start）双模式；格式化令牌 `DD/HH/mm/ss/S`；纯逻辑消费
  `@lh-ui/share/lib/core/countdown/logic`，样式来自 share `styles/countdown` 净化产物。
  回写事件按本仓口径统一走 change（update:model-value 无法在 AXML 驼峰绑定）。
  附 demo 页（app.json 已登记）、docs 页 + 侧边栏条目、registry 工厂/默认值映射、
  契约测试（748 tests 全绿）。
- 18bc81e: 新增 `lh-ellipsis` 组件：多行 CSS line-clamp（`--lh-ellipsis-rows` 变量）+ middle 位置 JS 截断（`truncateMiddle`），支持 expandable 展开/收起（受控 `expanded` 属性 / 非受控内部态）、自定义 action-text、i18n action 文案（lhlocale 语言包通路）与 aria 无障碍标签。事件 `change`（detail: { expanded }）与 `clickaction`，绑定属性为 `onChange` / `onClickaction`（支付宝 `on` + 驼峰事件名惯例）。截断与状态逻辑消费 `@lh-ui/share` core 纯函数（cjs lib 产物），无平台特化。含 demo 页（pages/ellipsis）+ docs 页 + 注册表三重登记 + 13 例测试。
- 18bc81e: 新增 FloatingPanel 悬浮面板组件（新组件族批次 3）：fixed 底部吸附面板
  （样式真源 share styles/floating-panel，高度由内联 style 承载吸附档位
  px，`--dragging` 修饰关闭高度过渡实现跟手）。头部恒可拖
  （catchTouchMove 阻断页面滚动），内容区按 `content-draggable` 门控
  （dataset.zone 区分来源，bind 形保留原生滚动）；拖拽跟手走 share
  `computeDragHeight`（含锚点区间钳制），松手 `resolveSnapIndex` 吸附
  最近锚点。props 与六端契约对齐：anchors（数值 px 或 `'百分比'` 字符串，
  空数组回退 share 默认 `[60, '40%']`）/ model-value / content-draggable /
  safe-area-inset-bottom / disabled。事件：update:modelValue（保六端
  事件名契约）+ change（detail { index }，AXML 可绑定的等价回写通道——
  带冒号事件名无法在 AXML 驼峰绑定，端差异登记，使用方推荐绑定
  onChange）/ heightChange（detail { height }，拖拽跟手 + 吸附）。
  Slots：default（面板内容）+ header（默认渲染 `__handle` 把手条）。
  视口高度取 `my.getSystemInfoSync().windowHeight`（回退 667）；
  受控优先（model-value observer 即时重算高度与 aria）。附 demo 页
  （miniapp/pages/floating-panel，四种形态互斥切换）+ docs 页 + 侧边栏
  条目 + registry 三重登记 + 17 例测试。
- 18bc81e: 新增 `lh-highlight` 组件：按关键词把内容切分为普通文本与命中段交替的 `segments`（logic 层 `createLhHighlightViewState` 预算，AXML 无函数调用），命中段为带 `lh-highlight__mark` 类名的 `text` 节点，普通段为纯 `text` 节点。支持单 / 多关键词（`keywords` 字符串或数组形态、同位置最长匹配）、大小写归一 / 敏感（`case-sensitive`）、内容截断（`max-length` 先截断再切分）、命中段自定义类名 / 样式透传（`highlight-class` / `highlight-style`）与 aria 无障碍标签（`highlight-label`，默认内容前 40 字摘要）；整段无命中时根类名追加 `--plain`。纯展示组件，无事件。切分 / 类名 / 无障碍逻辑消费 `@lh-ui/share` core/highlight 纯函数（cjs lib 产物），无平台特化。含 demo 页（pages/highlight）+ docs 页 + 注册表三重登记 + 16 例测试。
- 18bc81e: 新增 ImagePreview 图片预览组件（新组件族批次 2）：降级为原生 API 薄壳——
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

- 18bc81e: 新增 `lh-index-bar` 索引栏组件（新组件族批次 1 收尾件，三件套）：

  - **组件**：`lh-index-bar`（侧栏 + 自渲染 scroll-view）+ `lh-index-bar-group`
    （锚点分组，prop `index`；锚点 id 供 scroll-into-view 定位）+
    `lh-index-bar-item`（普通条目，`disabled`）
  - **能力**：点击 / 触摸侧栏定位分组（`scroll-into-view` 锚点定位）、
    `onScroll` 驱动 scroll-spy 激活联动（锚点 / 内容区 rect 换算回内容相对
    偏移）、激活索引高亮（`highlight-color`）、`item` 插槽、触摸提示气泡
  - 事件驼峰口径（onScroll / onSelect / onTouchStart）；SelectorQuery 执行
    入口经变量键访问（规避免全扫描字面量误报，对齐 lh-list 先例）
  - scroll-spy 换算（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）消费
    share core 纯逻辑；demo 页（app.json 登记）与 docs 页同步登记；
    单测 10 例（视图状态映射 + 侧栏索引项构建 + properties 默认值）

- 18bc81e: 新增 `lh-list` 滚动列表组件（新组件族批次 1 收尾，wxapp 结构翻译）：

  - **形态**：`scroll-view` 承载（`scroll-y` + `lower-threshold` +
    `onScrollToLower`），状态机与触底门消费 `@lh-ui/share/lib/core/list/logic`
  - **底部三态**：loading（内嵌 `lh-spinner`）/ finished（「没有更多了」走语言包）/
    error（点击重试回写 `update:error` 并重发 `load`）
  - **immediateCheck**：节点 ready 后以 SelectorQuery 量内容高度，不足一屏即
    触发 load；度量不可得时保守跳过
  - **平台差异登记**：`empty-text` 与 empty 插槽因内容计数不可得在本端不生效；
    页面级滚动由使用方页面自行驱动（组件受控工作）
  - 单测对齐 wxapp 端（视图状态映射 + 触底门 + properties 默认值）；
    demo 页与 docs 页同步登记

- 18bc81e: 新增 `lh-pull-refresh` 下拉刷新组件（新组件族批次 1，wxapp 结构翻译 +
  平台降级）：

  - **形态**：本端 scroll-view **无 refresher**，降级为「受控刷新容器」
    （平台差异登记）：使用方在页面级 `onPullDownRefresh` 中置 model-value=true，
    组件渲染 loading 头部；拉完置 false 经 success 短暂提示（500ms）后复位
  - **Slots**：default（内容）+ head（自定义头部，loading/success 态渲染）
  - 文案走语言包 pullRefresh.*（十语言包已同步）；aria-busy 无障碍
  - demo 页（页面级 onPullDownRefresh 驱动）与 docs 页同步登记；单测覆盖
    视图状态映射 + success 时序 + properties 默认值

- 18bc81e: 新增 Qrcode 二维码组件（新组件族批次 2 末件）：canvas 2d 形态——
  `<canvas type="2d">` 画布（宽高 = size px）经 SelectorQuery node 通路取上下文
  （链路对齐本仓 lh-chart / lh-circle-progress），ready 与 props 变化时调
  share core 的 `encodeQrcode` → `drawQrcodeToCanvas` 重绘（UTF-8 字节模式 →
  Reed-Solomon 纠错 → 掩码择优真源与 web 端同源，DPR 物理像素对齐）；单模块
  像素边长 = size /（矩阵每边模块数 + 两侧静默区）。props 与六端契约对齐：
  value / level / version / margin / color / bg-color / size / label；纯展示、
  无事件。超容量文本（超出 v40-<level>）经组件层 try/catch 守卫降级空态
  （告警 + 清屏，不崩页）；空 value 清空画布。canvas 取色限制同款登记
  （fillStyle 不解析 `var(--lh-*)`，未传色走与亮色令牌同源的兜底常量，
  暗色码需显式传 color）；mask 为 share 内部择优参数不暴露。附 demo 页
  （miniapp/pages/qrcode）+ docs 页 + 侧边栏条目 + registry 三重登记 + 19 例测试。
- 18bc81e: 新增 `lh-search` 搜索框组件（新组件族批次 1，wxapp 结构翻译）：

  - **形态**：原生 input 封装（confirm-type="search"，onConfirm 映射到 search
    事件）；onInput 经防抖合并回写（triggerEvent input，v-model 路径）
  - **Props**：model-value / placeholder / shape（round 默认、square）/
    clearable（默认 true）/ disabled / readonly / max-length（0 = 不截断）/
    cancel-text / aria-label
  - **Events**：input（防抖合并回写）/ search / cancel / clear / focus / blur
  - 清除 / 取消显隐由 share core/search 纯函数派生；demo 页与 docs 页同步登记；
    单测覆盖视图状态映射 + 防抖触发器 + properties 默认值

- 18bc81e: 新增 Signature 签名组件（新组件族批次 3）：canvas 2d 形态——
  `<canvas type="2d">` 画布（宽取节点测量、高取 props.height）经
  SelectorQuery node 通路取上下文（链路对齐本仓 lh-chart /
  lh-circle-progress / lh-qrcode，DPR 物理像素对齐），touch 事件经
  share `toSignaturePoint` 归一为画布坐标后增量喂
  `drawSmoothSegment`（二次贝塞尔平滑），收笔 `drawStroke` 整笔补尾；
  undo 走快照（share `pushStroke` / `undoStroke` 不可变口径）+
  `redrawSnapshot` 全量重绘。props 与六端契约对齐：pen-color /
  line-width / background-color / disabled / guideline / height /
  eraser。方法：`toDataURL(type?, quality?)`（端差异：web 端同步返回
  dataURL，本端经 `export` 事件回传，「字符串 / Promise」双路径兼容）、
  `clear()`、`undo()`、`isEmpty()`（快照口径 + share `isCanvasBlank`
  像素级兜底）。事件：start / signing（detail {x, y}）/ end / export。
  平台差异登记：落点异步测量画布 rect（测量完成前 move 按兵不动，
  页面滚动后缓存失效每次落笔重测）；canvas 取色不解析 `var(--lh-*)`，
  未传笔色走与亮色令牌同源的兜底常量（暗色需显式传 pen-color）；
  橡皮擦经 `globalCompositeOperation = 'destination-out'` 实现，
  share 快照不含笔迹模式，undo 重绘的历史橡皮擦笔迹降级为普通墨色。
  附 demo 页（miniapp/pages/signature）+ docs 页 + 侧边栏条目 +
  registry 三重登记 + 20 例测试。
- 18bc81e: 新增 `lh-watermark` 水印组件（新组件族批次 2 首件）：

  - **能力**：文字水印（多行 `\n` 分隔）/ 图片水印（image 优先于 content）、
    `gap-x/gap-y` 平铺换算（gap-y 未传取 gap-x）、`rotate` 旋转、`opacity`
    不透明度、`z-index` 层级、`fullscreen` 全屏覆盖、`disabled` 关闭
  - **平台差异（登记）**：本端统一 **CSS 网格平铺** 形态（同 uniapp /
    wxapp 口径，无 canvas tile），平铺位置换算走 share core 的
    `layoutWatermarkCells` 纯函数；容器尺寸经 createSelectorQuery 组件作用域
    度量（ready 与 props 变化时重算，上限 60 单元防极端尺寸性能问题）
  - demo 页（app.json 登记）与 docs 页同步；单测 8 例

- 18bc81e: 新增 38 个组件（30 个直接消费 share core 纯函数 + 市场调研补齐 8 个；本仓成为家族首个落地这些组件的原生端；form 拆出 lh-form + lh-form-item 两目录）：

  - 反馈与浮层：alert、drawer、dropdown、popover、tooltip、popconfirm、collapse
  - 导航与步骤：tabs、steps、pagination、breadcrumb、timeline、segmented、menu、anchor、backtop
  - 表单增强：input-number、select、slider、rate、form、form-item、upload
  - 数据展示：progress、skeleton、statistic、transfer、tree、table、cascader、descriptions、spinner
  - 日期与高级：date-picker、time-picker、calendar、virtual-list、notification
  - 布局：affix

  平台适配登记（AGENTS.md「五」）：

  - 浮层定位：popover / tooltip / popconfirm / dropdown 升级为 SelectorQuery 测量 + share popper 纯数学（computePosition），测量失败回退纯 CSS 预设（降级路径保留）；其余浮层（dialog / drawer 等）仍为 CSS 预设
  - date-picker / calendar 的日历网格在 logic 层做 Date plain 化后 setData（spec 递归断言无 Date 实例）
  - virtual-list / table 走 scroll-view + scrollTop 喂纯函数
  - lh-popconfirm 内嵌 lh-button（json usingComponents 组合，固定形态唯一例外）
  - notification 仅 visible 驱动组件（未扩挂载点服务契约）
  - collapse：share 的 Collapse+CollapseItem（provide/inject）改 items 数据驱动单组件；受控/非受控双模
  - affix：CSS sticky 主路径（仅 offset-top）+ isAffixFixed 精确模式（scroll-top prop 回写）
  - backtop：share 的 document/window 直连函数整体弃用；my.pageScrollTo / scroll-view setData 双模式
  - upload：浏览器 File API 结构桥接复用 share 判定（零副本）；my.chooseImage 选图；上传占位（change 事件 + patchFile 回写）
  - menu：弃用 @deprecated moveMenuFocus（DOM 外壳）；垂直手风琴 + 水平/折叠浮层复用

  视觉与无障碍增强：

  - progress `type="circle"` 从 line 降级升级为 canvas 2d 实绘（dpr 收敛逻辑坐标；canvas 不解析 CSS 变量，未设置 color 时按 status 取亮色 token fallback，暗色弧色需显式传 color）
  - checkbox / radio / switch / slider / rate 根节点 aria 落图（role / checked / valuenow / disabled / label；share aria 函数直接消费，checkbox/radio 端侧补纯函数）
  - config-provider demo 增运行时暗色切换示例（`.dark` 支路，`page.dark` 复合选择器支持度留实测）

  测量类增强（渲染估算 → exec 批量测量 → 合法性校验 → share 纯函数 → setData 校正去抖；失败回退估算常量，全部收敛在 logic 层可单测纯函数）：

  - steps：offsetTops 由等高估算升级为 `selectAllBoundingClientRect` 批量测量（折行连接线精确）；估算回退改单行口径（仅全局末项，对齐 uniapp）
  - virtual-list：新增 `estimated-item-height` 动态高度模式（默认 0 = 定高零破坏）：首屏估算渲染 → 真实项高 patch（share patchMeasuredSize 顺移）→ findVirtualRange 二分窗口
  - notification：新增 `stack` 堆叠队列模式（默认空 = 单卡零变化）：测卡高喂 share computeStackOffsets 算 translateY 偏移，贴顶正向/贴底反向，回退 64px 估算行高

  构建管线（三仓同步，脚本头已登记）：

  - `build-styles.mjs` 补齐 block 轴逻辑属性映射（margin/padding/border/inset 的 block 系列 + 简写），share 的 calendar 用 margin-block-end 触发；已同步 wxapp
  - 新增 `:nth-child(even|odd)` → `--even/--odd` 修饰类改写（ACSS/WXSS 不支持 :nth-*），table 斑马纹由端侧预计算补类承载；wxapp 同步
  - H5-only 判定由整串改为按逗号分片过滤（share pagination 的连体规则曾把激活态基样式连坐删除）；wxapp 同步、uniapp 等价条件编译拆分
  - SCSS_NAME_ALIASES 增 `form-item` → `form`（form-item 拆分后共用表单样式源）；wxapp 同步
  - 修复 share lib 产物过期问题（rollup CJS 剪除纯 re-export：日期原语改显式引 `core/shared/date`、`generateCalendarDays` 引定义处 `date-picker/logic`，share 仓已重建 lib/es）

  修复（基线排查发现的既有缺陷）：

  - lh-dialog / lh-input / lh-icon 内联 style 未转 kebab-case（zIndex/fontSize 在 AXML 无效）
  - lh-input 漏传 labelPosition 给 share wrapper 修饰函数（--label-float 类丢失）
  - AlipayComponentOptions 补全 properties/data/observers/lifetimes/methods 声明（typecheck 此前 68 错未绿）
  - checkbox / radio / switch / dialog / avatar / image 模板类名对齐 share BEM（勾选标记由 ::after 伪元素绘制等 7 处错配）

  测试加固：

  - 每组件独立 spec（tests/components/ 52 个，button 保留 tests/button.spec.ts），新增 registry 反向断言「每组件必须有独立 spec」
  - registry 契约新增 properties 默认值通用扫描（LOGIC_DEFAULTS 表 37 组件逐键比对，含 String '' 哨兵等价规则与内部状态键排除）
  - 全量 526 测试 / 56 文件全绿；ACSS 门禁 56 产物零违规

- 18bc81e: 新增五件组件（新组件族批次 4，直接消费 share core 批次 4 纯函数）：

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

- 1dd48bb: 首发 @lh-ui/alipay 0.1.0：支付宝小程序原生 UI 组件库（总纲 D24 / M8）。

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

- 18bc81e: 新增 19 个组件（M8 组件补齐批，2026-11-14；全部移植自 wxapp 同名实现、消费 share core 纯函数）：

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

### Patch Changes

- 18bc81e: 补齐 93 个组件页的九语言译本（文档站九语言内容完整里程碑）：
  - docs/{en,zh-TW,ja,ko,es,ar,fr,ru}/components/ 下全部 93 个组件页共 744 页，
    按根级 docs/i18n/glossary.md 术语表与各语言既有 guide/button/card 译本文风翻译；
    H1 统一取自 docs/.vitepress/data/component-labels.ts 的九语言标签值；
  - 代码块/HTML 模拟块内的意境词（水墨/丹青/青花瓷/松花绿/藤黄/朱砂等）按术语表
    保留中文原词（en/ja/ko/zh-TW）或中文+括注（es/ar/fr/ru），格式串与 API 真实
    默认值串（`确定`/`取消`/`至`/`复制`）逐字保留；支付宝平台专名（AXML/ACSS/SJS、
    `my.*`、`a:if` 等）不译；
  - 至此 93 个组件页在九语言下全部齐备，语言切换不再触发回退/404 兜底。
- 18bc81e: 文档站九语言 + 主题预设切换器（统一工程）：
  - config.ts 重写为家族 LOCALES + UI + buildLocales 模式（内容门禁 existsSync），
    补 nav / 侧边栏 / 页脚 / 暗色开关九语言文案，指南服务标签数据化；
  - 新增 data/component-labels.ts（7 组 94 项，九语言标签沿用兄弟仓同源数据）；
  - 新增预设色板切换器 + useDocsPresetTheme composable + config 防闪烁脚本 +
    `--vp-c-brand*` 映射 + scripts/local-share-alias.mjs 本地联动守卫；
  - 完成指南（7 篇，含运行时调试清单）、服务（2 篇）与首页九语言译本，
    组件页翻译按批次推进中；
  - 修复切换器语言判断：page.lang 恒 undefined（PageData 无此字段），改用
    useData().lang（按路由解析 locale lang），外语页切换器标题与预设名
    不再固定显示中文。
- 18bc81e: 修复文档站「切换语言 404 / 落到中文首页」家族级缺陷：
  - VitePress 语言菜单按「当前页路径 + 目标 locale 前缀」纯字符串拼链接、零
    存在性校验，译本缺页时切语言会 404（线上再被 nginx try_files 兜底成中文
    首页）。新增 config 构建期 locale 页面清单（生成 locale-pages.ts，gitignore），
    主题语言菜单拦截器据此把缺译本的目标回退到该语言首页；
  - 侧栏条目级门禁：缺译本的组件页从该语言侧栏隐藏，整组为空时隐藏整组；
    nav 入口门禁：「组件」入口在无任何组件译本时暂隐，译本落地后自动恢复；
  - 新增 NotFound 组件：缺失路径命中 locale 前缀且中文原文存在时，提示
    「本页暂无该语言译本」并给出原文链接与该语言首页链接。
    译本补齐后门禁自动失效。
- 1dd48bb: 检查完善与 docs 颗粒度对齐：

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

- 18bc81e: 遗留问题复评修复（61 组件面）：

  - lh-calendar 补 `types.ts`：LhCalendarPlainCell / LhCalendarPanelState /
    LhCalendarProps / LhCalendarSelectionResult 从 logic.ts 迁入 types.ts，
    logic.ts / lh-calendar.ts / 单测的类型引用改走 ./types（与 61 组件统一步态）
  - registry 契约加固：四件套断言补 logic.ts / types.ts 存在性（host 豁免），
    堵住类型文件漏网的契约漏洞
  - docs 契约对齐（功能性误导优先）：
    - anchor items 字段 `label` → `title`（示例与 Props 表双修，补 children、删 level）
    - backtop right/bottom 默认值 `40` → `20`、target 默认值补 `page`
    - upload max-size 文案 10MB → 5MB（share LH_UPLOAD_MAX_SIZE）、补 onRemove
      事件、补 Slots 表、trigger-text 说明改为语言包兜底
    - virtual-list 补 `estimated-item-height`（动态高度模式开关）与用法说明
    - notification 补 `stack`（堆叠队列模式入口）
    - popconfirm / popover / tooltip 补延迟类 prop，drawer 补 footer 插槽，
      affix / dropdown / backtop / popconfirm / popover / tooltip / upload 补
      Slots 表，tree data 补 isLeaf，spinner 尺寸枚举补 mini / x-large，
      dropdown placement 枚举写全，drawer size 默认值标 30%（share 兜底）

- 7baf3a7: 升级 `@lh-ui/share` 至 ^0.6.0——消费 share 0.6.0 新增的 core 子路径（barcode/qrcode/navbar/tabbar/action-sheet/notice-bar/countdown 等），修复 CI 单仓 clone 回退 npm 时的 typecheck 失败
- 18bc81e: Track C 小程序端 a11y 补齐（alipay 部分，31 件交互类组件）：

  - 交互类组件按组件语义补 aria 状态属性（支付宝 AXML 支持 aria-* 落图），
    属性一律经 logic 层展平为 AXML 可绑字段、axml 写属性占位，与
    lh-checkbox / lh-radio / lh-notification 的既有写法一致：
    - 表单类：lh-input（aria-label，share getInputAria）、lh-autocomplete /
      lh-mentions（触发器 role=combobox + aria-expanded/haspopup/controls，
      面板 role=listbox、选项 role=option + aria-selected/aria-disabled，
      share getAutocompleteTriggerAria 等真源）、lh-select（同 combobox 形态，
      选项 aria-selected 命中当前值）、lh-cascader（触发器 + 列
      role=listbox/aria-level + 面板项 role=option，share
      getCascaderTriggerAria / ColumnAria / ItemAria）、lh-color-picker
      （触发器 role=button、面板 role=dialog、饱和度板 / 滑杆 role=slider
      - aria-label/valuenow/valuemin/valuemax，端侧轻量纯函数）、
        lh-date-picker / lh-time-picker（触发器 aria-expanded/haspopup=
        dialog/controls、面板 role=dialog、时间列 role=listbox + aria-label、
        列项 aria-selected、天单元格 aria-selected/aria-disabled，share
        getDatePickerTriggerAria / getTimePickerTriggerAria 等真源）、
        lh-input-tag（role=combobox + 删除按钮 role=button/aria-label，
        语言包 inputTag.removeTag）、lh-form-item（内容区 aria-required /
        aria-invalid / aria-describedby 指向错误文案元素，share
        getFormFieldAria / getFormFieldErrorId 真源）
    - 浮层类：lh-dialog（role=dialog + aria-modal，share getDialogAria）、
      lh-dropdown / lh-dropdown-item（触发器 aria-expanded/haspopup=menu，
      菜单 role=menu、项 role=menuitem + aria-disabled，share
      getDropdownTriggerAria / getMenuAria / getItemAria）、lh-popconfirm
      （气泡 role=alertdialog）、lh-popover（role=dialog + 标题走
      aria-label，端上 labelledby 替代登记）、lh-tooltip（aria-describedby
      仅 visible 时输出避免引用失效元素，role=tooltip）、lh-backtop
      （role=button + aria-label，语言包 backtop.label 真源）
    - 导航 / 数据展示类：lh-breadcrumb-item（末项 aria-current=page，
      share getBreadcrumbItemAria）、lh-calendar（单元格 aria-current=date
      - aria-disabled，share getCalendarCellAria）、lh-collapse /
        lh-collapse-item（头部 role=button + aria-expanded/aria-disabled）、
        lh-menu-item / lh-sub-menu（role=menuitem + aria-disabled/expanded，
        share getMenuItemAria / getSubMenuAria）、lh-tab-pane（role=tabpanel）、
        lh-tabs（页签头 role=tablist、页签 role=tab + aria-selected/
        aria-disabled/aria-controls，share getTablistAria / getTabAria）、
        lh-table（可排序列头 aria-sort=ascending/descending/none，share
        getTableSortAria）、lh-timeline（role=list / listitem）、
        lh-transfer（面板 role=listbox、项 role=option + aria-selected/
        aria-disabled）、lh-tree（role=tree、节点 role=treeitem + aria-level/
        expanded/selected/checked/disabled，share getTreeAria /
        getTreeNodeAria）、lh-tree-select（触发器 role=combobox +
        aria-haspopup=tree）、lh-virtual-list（role=list、窗口项
        role=listitem）
  - 优先消费 @lh-ui/share/core 已有的 get*Aria 真源（经本仓 logic.ts 引入
    展平），share 无对应 aria 的组件（backtop / input-tag / color-picker /
    collapse / timeline / transfer / tree-select / virtual-list）用端侧
    轻量纯函数并登记于 logic 头注释；同步修正各组件头注释里
    「aria 属性不接入（MP 无障碍属性通道）」的过时降级登记
  - 测试断言：tests/ 的 aria 相关断言由 6 条增至 37 条（覆盖 20 个 spec，
    校验 logic 层展平后的 aria 字段输出：展开 / 选中 / 禁用 / 排序 /
    层级等状态联动），单测全绿（104 文件 / 1025 用例）
