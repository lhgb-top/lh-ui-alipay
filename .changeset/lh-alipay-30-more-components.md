---
'@lh-ui/alipay': minor
---

新增 38 个组件（30 个直接消费 share core 纯函数 + 市场调研补齐 8 个；本仓成为家族首个落地这些组件的原生端；form 拆出 lh-form + lh-form-item 两目录）：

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
