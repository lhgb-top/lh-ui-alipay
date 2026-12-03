/**
 * 样式构建（支付宝小程序原生净化管线）
 *
 * 【同源登记】本脚本与 lh-ui-uniapp/scripts/build-styles.mjs 同源（三端同步：
 * uniapp / wxapp / alipay，改动需三仓同步）。与 uniapp 版的关键差异——
 * **本仓没有 uni 条件编译预处理器**：H5-only 规则（:hover / :focus / ::placeholder /
 * [dir='rtl'] / @media prefers-* / 裸标签选择器）在 uniapp 版用 `#ifdef H5` 注释
 * 夹住、由 uni 编译链在 MP 端剔除；alipay 原生没有这层编译链，这些规则进了 acss
 * 就是死代码且违反 ACSS 白名单，所以**直接删除**。逻辑属性也不需要双发，直接
 * 替换为物理属性（MP 固定 LTR 渲染）。
 *
 *【同步登记】2026-11-05：block 轴逻辑属性映射表（margin/padding/border/inset 的
 * block-start/end 系列）从 wxapp 残缺版补齐至与 uniapp 一致（share 的 calendar
 * 用 margin-block-end 触发）；新增 `:nth-child(even|odd)` → `--even/--odd` 修饰类
 * 改写（share table 斑马纹，奇偶判定由端侧 table 预计算补类）；H5-only 判定由
 * 整串改为按逗号分片过滤（share 的 pagination 连体规则曾把激活态基样式连坐删除）。
 * 三处均已同步 wxapp / uniapp（uniapp 侧为条件编译拆分形态）。
 *
 * 管线（确定性机械变换，全部可 diff 抽查）：
 *   1. sass modern API 编译 share 的 styles/<name>/index.scss
 *   2. postcss 净化：
 *      - `:root` → `page`（小程序无 html 根，page 是页面根选择器）
 *      - `[data-theme='dark'], .dark` → `page.dark, .dark`（保留 .dark 类供
 *        config-provider 包装视图模式，ACSS 的 CSS 变量沿 DOM 树级联）
 *      - 删除 H5-only 规则：:hover / :focus / :focus-visible / ::placeholder /
 *        [dir='rtl'] 方向覆盖块 / @media (prefers-*) 查询 / 仅 RTL 引用的 *-rtl keyframes
 *      - 逻辑属性 → 物理属性直替换（ACSS 不识别 margin/padding/border/inset 的
 *        inline/start/end 系列；MP 固定 LTR，等值替换无语义损失）
 *      - `svg {}` 后代选择器 → `.lh-iconfont`（iconfont 方案）
 *      - `img {}` 后代选择器 → `.lh-img`（小程序端走 <image>，模板需写 class="lh-img"）
 *      - 其余裸标签选择器（ACSS 仅支持 page）：整规则删除
 *      - `:not(同族修饰类)` / `:not(:last-child)` 剥离（ACSS 不支持 :not()）
 *      - 通配符：`PREFIX > * + *` → 父规则 flex + gap；`PREFIX > *` → 丢弃并告警
 *   3. 输出 src/components/lh-<name>/lh-<name>.acss（自足 ACSS，禁止手改）
 *
 * 命令式服务宿主样式（2026-11-04 增）：alipay 的挂载点组件在 src/{message,loading}/，
 * 不在 src/components/ 扫描范围内——宿主 axml 用的 .lh-message__item / .lh-loading
 * 等 share 类没有产物来源（uniapp 无此问题：其宿主就是 src/components/lh-message
 * 组件本体）。本段把 share styles/{message,loading} 净化后落到宿主目录
 * lh-*-host.acss（目录存在性守卫，uniapp 侧同步后自动 no-op）。
 *
 * 主题变量产物：src/theme/index.acss —— share 的 theme/index.scss 做上述选择器
 * 替换生成，含 `page { --lh-* }` 明色 + `page.dark, .dark { … }` 暗色。
 * 使用方在 app.acss 里 `@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss'`
 * （ACSS @import 不解析 npm 包名——包名→mini_npm 的映射只用于
 * usingComponents 的 js/json，故 acss 走相对路径；2026-11-04 修正，
 * 该指引为 alipay 端专属文案，uniapp 同源脚本无对应段，仅登记）。
 *
 * 组件清单按 src/components/ 扫描（「只有本仓真实存在的组件才出产物」）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as sass from 'sass'
import postcss from 'postcss'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const resolvePath = (p) => path.resolve(root, p)

function writeFile(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content, 'utf-8')
}

async function compileScss(input) {
  const result = await sass.compileAsync(input, {
    style: 'expanded',
    loadPaths: [resolvePath('node_modules')],
    silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin'],
  })
  return result.css
}

// ============================== 净化规则 ==============================

/**
 * 判断该规则是否只服务于 H5（小程序无鼠标焦点 / 无 placeholder 伪元素 / 无 dir 语义）
 * - 选择器含 :hover / :focus / :focus-visible / ::placeholder
 * - 选择器含 [dir='rtl']：方向覆盖块，ACSS 无属性选择器且 MP 无 dir 语义
 */
function isH5Only(selector) {
  return /:(?:hover|focus|focus-visible)|::placeholder|\[dir=/.test(selector)
}

/**
 * 判断 @media 参数是否为 prefers-* 查询。
 * 【关键】AtRule.params 只含括号部分，不含 @media 前缀，正则不能要求前缀。
 */
function isPrefersMedia(params) {
  return /\(\s*prefers-/.test(params)
}

/**
 * 裸标签选择器判断（除 page 外）：ACSS 只支持 page 一个标签选择器。
 *
 * 与 verify-acss.mjs 的 TAG_SELECTOR 同构。svg / img 已由上方规则改写成类名，
 * page 由 `:root` 映射而来，剩余裸标签（nav / ol / li / circle …）整规则删除。
 */
const TAG_SELECTOR_RE = /(?:^|[\s,+~>])([a-zA-Z][\w-]*)(?=[\s.+~,#>{]|$)/g
const ALLOWED_TAGS = new Set(['page'])

function hasBareTagSelector(selector) {
  TAG_SELECTOR_RE.lastIndex = 0
  let match
  while ((match = TAG_SELECTOR_RE.exec(selector))) {
    if (!ALLOWED_TAGS.has(match[1])) return true
  }
  return false
}

/**
 * 节点是否位于 @keyframes 内部。
 * @keyframes 的关键帧块（to / from / 0%）在 postcss 里也是 Rule 节点，
 * 选择器形如 `to` / `from`，会被 hasBareTagSelector 误判为裸标签，必须跳过
 * （与 verify-acss 的「非选择器行跳过」同构）。
 */
function isInsideKeyframes(node) {
  let parent = node.parent
  while (parent) {
    if (parent.type === 'atrule' && parent.name === 'keyframes') return true
    parent = parent.parent
  }
  return false
}

// ============================== 逻辑属性降级（固定 LTR） ==============================

/**
 * share 样式源为支持 RTL（阿拉伯语）已全面改用逻辑属性；ACSS 不识别这些属性，
 * 原样进产物等同于布局丢失。alipay 端 MP 固定按 LTR 渲染（无 dir 文档方向），
 * 直接等值替换为物理属性（不做 uniapp 版的双发——双发的 #ifdef H5 段没有
 * 预处理器剔除，反而会污染产物）。
 *
 * 未登记映射的逻辑属性直接抛错，强制新增组件时显式决定降级方式，
 * 沿用本管线「未覆盖形态抛错、不被静默吞掉」的设计。
 */

/** 1:1 映射的逻辑属性（inline 轴起止边） */
const INLINE_LOGICAL_PROPS = {
  'margin-inline-start': 'margin-left',
  'margin-inline-end': 'margin-right',
  'padding-inline-start': 'padding-left',
  'padding-inline-end': 'padding-right',
  'border-inline-start': 'border-left',
  'border-inline-end': 'border-right',
  'border-inline-start-width': 'border-left-width',
  'border-inline-start-style': 'border-left-style',
  'border-inline-start-color': 'border-left-color',
  'border-inline-end-width': 'border-right-width',
  'border-inline-end-style': 'border-right-style',
  'border-inline-end-color': 'border-right-color',
  'inset-inline-start': 'left',
  'inset-inline-end': 'right',
}

/** 轴简写：一份值拆成起止两条物理声明 */
const INLINE_SHORTHANDS = {
  'margin-inline': ['margin-left', 'margin-right'],
  'padding-inline': ['padding-left', 'padding-right'],
  'inset-inline': ['left', 'right'],
}

/** block 轴（垂直）逻辑属性：ACSS 不识别，LTR 下映射到固定物理边（top / bottom） */
const BLOCK_LOGICAL_PROPS = {
  'margin-block-start': 'margin-top',
  'margin-block-end': 'margin-bottom',
  'padding-block-start': 'padding-top',
  'padding-block-end': 'padding-bottom',
  'border-block-start': 'border-top',
  'border-block-end': 'border-bottom',
  'border-block-start-width': 'border-top-width',
  'border-block-start-style': 'border-top-style',
  'border-block-start-color': 'border-top-color',
  'border-block-end-width': 'border-bottom-width',
  'border-block-end-style': 'border-bottom-style',
  'border-block-end-color': 'border-bottom-color',
  'inset-block-start': 'top',
  'inset-block-end': 'bottom',
}

/** block 轴简写：一份值拆成上下两条物理声明（同 INLINE_SHORTHANDS 对称） */
const BLOCK_SHORTHANDS = {
  'margin-block': ['margin-top', 'margin-bottom'],
  'padding-block': ['padding-top', 'padding-bottom'],
  'inset-block': ['top', 'bottom'],
}

/** 角圆角逻辑属性（block 轴 + inline 轴组合），LTR 下映射到固定物理角 */
const LOGICAL_RADII = {
  'border-start-start-radius': 'border-top-left-radius',
  'border-start-end-radius': 'border-top-right-radius',
  'border-end-start-radius': 'border-bottom-left-radius',
  'border-end-end-radius': 'border-bottom-right-radius',
}

/** text-align 的逻辑值（值级降级，prop 本身 ACSS 支持） */
const LOGICAL_TEXT_ALIGN = { start: 'left', end: 'right' }

/** 命中即视为需要降级处理的逻辑属性名（含未登记者，用于抛错） */
const LOGICAL_PROP_RE =
  /^(?:margin|padding|inset)-(?:inline|block|inline-start|inline-end|block-start|block-end)$|^(?:margin|padding|border|inset)-(?:inline|block)-(?:start|end)(?:-(?:width|style|color))?$|^border-(?:start|end)-(?:start|end)-radius$/

function physicalDecl(prop, value, important) {
  return postcss.decl({ prop, value, important })
}

/** 规则内的逻辑声明逐条降级；命中未登记的逻辑属性则抛错 */
function rewriteLogicalDeclarations(ruleNode) {
  const decls = (ruleNode.nodes ?? []).filter((n) => n.type === 'decl')
  for (const node of decls) {
    const { prop, value, important } = node

    if (prop === 'text-align' && LOGICAL_TEXT_ALIGN[value.trim()]) {
      node.replaceWith(physicalDecl(prop, LOGICAL_TEXT_ALIGN[value.trim()], important))
      continue
    }

    if (LOGICAL_RADII[prop]) {
      node.replaceWith(physicalDecl(LOGICAL_RADII[prop], value, important))
      continue
    }

    if (INLINE_SHORTHANDS[prop]) {
      const physical = INLINE_SHORTHANDS[prop].map((p) => physicalDecl(p, value, important))
      node.replaceWith(physical)
      continue
    }

    // block 轴简写（margin-block / padding-block / inset-block）
    if (BLOCK_SHORTHANDS[prop]) {
      const physical = BLOCK_SHORTHANDS[prop].map((p) => physicalDecl(p, value, important))
      node.replaceWith(physical)
      continue
    }

    if (INLINE_LOGICAL_PROPS[prop]) {
      node.replaceWith(physicalDecl(INLINE_LOGICAL_PROPS[prop], value, important))
      continue
    }

    // block 轴（垂直）逻辑属性：与 inline 轴同款等值替换
    if (BLOCK_LOGICAL_PROPS[prop]) {
      node.replaceWith(physicalDecl(BLOCK_LOGICAL_PROPS[prop], value, important))
      continue
    }

    if (LOGICAL_PROP_RE.test(prop)) {
      throw new Error(
        `[build-styles] 未支持的逻辑属性：${prop}（ACSS 不识别，请在 build-styles.mjs 补登记降级映射）`,
      )
    }
  }
}

/**
 * 裸标签选择器改写（ACSS 无标签选择器，只有 page 被放行）。
 * - `svg` → `.lh-iconfont`：iconfont 方案下图标改用字体类渲染。
 * - `img` → `.lh-img`：小程序端图片走 <image>，模板的图片节点需写 class="lh-img"。
 * 只改「标签选择器」，不动 class 里的同名片段（如 .lh-avatar__img 不受影响）。
 */
function rewriteTagSelector(selector, tag, className) {
  const re = new RegExp(`(^|[\\s>+~,])${tag}(?=[\\s.+~,#:[\\s]|$)`, 'g')
  return selector.replace(re, `$1.${className}`)
}

/**
 * 通配符选择器映射（ACSS 不支持 `*`）
 *
 * `PREFIX > * + * { margin-left: Npx }` 是「相邻兄弟间距」的通用写法，
 * MP 端改为在父节点上用 flex + gap 表达等价间距，并删除通配规则本身：
 *   - 父规则没有 display: flex/inline-flex/grid 时补 display: flex
 *   - 父规则有 text-align: right/center/left 时同步映射到 justify-content
 * 未覆盖的通配形态（如 `> *`、纵向 margin-top 兄弟间距）直接抛错或告警，
 * 强制新增组件时显式决定映射方式，不被静默吞掉。
 */
const SIBLING_GAP_SELECTOR = /^(.*?)\s*>\s*\*\s*\+\s*\*$/
const FLEX_DISPLAYS = new Set(['flex', 'inline-flex', 'grid', 'inline-grid'])
const TEXT_ALIGN_TO_JUSTIFY = {
  left: 'flex-start',
  right: 'flex-end',
  center: 'center',
}

function mapUniversalSelector(ruleNode) {
  const match = SIBLING_GAP_SELECTOR.exec(ruleNode.selector.trim())
  if (!match) return false
  const prefix = match[1].trim()

  const decls = ruleNode.nodes?.filter((n) => n.type === 'decl') ?? []
  if (decls.length !== 1) {
    throw new Error(
      `[build-styles] 未支持的通配规则：${ruleNode.selector}（仅支持单条 margin 声明的 > * + *）`,
    )
  }
  // 兄弟间距声明：margin-left（物理）或 margin-inline-start/end（逻辑，RTL 提交引入）。
  // 映射目标是父节点的 flex gap——间距值与方向无关；MP 固定 LTR，直接取值注入
  const GAP_PROP_ALIASES = new Set(['margin-left', 'margin-inline-start', 'margin-inline-end'])
  if (!GAP_PROP_ALIASES.has(decls[0].prop)) {
    throw new Error(
      `[build-styles] 未支持的通配规则：${ruleNode.selector}（仅支持单条 margin-left / margin-inline-* 的 > * + *）`,
    )
  }
  const gapValue = decls[0].value

  const parent = ruleNode.parent
  const sibling =
    parent && parent.nodes
      ? parent.nodes.find((n) => n.type === 'rule' && n.selector === prefix)
      : undefined
  if (!sibling) {
    throw new Error(
      `[build-styles] 通配规则 ${ruleNode.selector} 找不到父规则 ${prefix}，无法注入 gap`,
    )
  }

  const existing = sibling.nodes?.filter((n) => n.type === 'decl') ?? []
  const hasFlex = existing.some((n) => n.prop === 'display' && FLEX_DISPLAYS.has(n.value))
  const textAlign = existing.find((n) => n.prop === 'text-align')

  const injects = []
  if (!hasFlex) injects.push(postcss.decl({ prop: 'display', value: 'flex' }))
  if (textAlign && TEXT_ALIGN_TO_JUSTIFY[textAlign.value]) {
    injects.push(
      postcss.decl({ prop: 'justify-content', value: TEXT_ALIGN_TO_JUSTIFY[textAlign.value] }),
    )
  }
  injects.push(postcss.decl({ prop: 'gap', value: gapValue }))
  sibling.append(injects)

  ruleNode.remove()
  console.warn(`[build-styles] 通配映射：${ruleNode.selector} -> ${prefix} { display:flex; gap:${gapValue} }`)
  return true
}

/**
 * 子代通配映射（ACSS 不支持 `*`）：`PREFIX > *` 无任何等价表达。
 * 显式决定：删除该规则并告警，由使用者在子节点上自行写样式。
 */
const CHILD_WILDCARD_SELECTOR = /^(.*?)\s*>\s*\*$/

function mapChildWildcardSelector(ruleNode) {
  if (!CHILD_WILDCARD_SELECTOR.test(ruleNode.selector.trim())) return false
  const selector = ruleNode.selector
  ruleNode.remove()
  console.warn(
    `[build-styles] 子代通配丢弃：${selector.trim()}（ACSS 不支持 *，请在使用者侧给子节点写样式）`,
  )
  return true
}

/**
 * 节点是否位于 `@media (prefers-*)` 块内。
 *
 * prefers 查询块会被整体删除，块内的规则（含 `.lh-progress *` 这类通配）
 * 无需净化，直接跳过——净化它们反而会触发 mapUniversalSelector 的抛错。
 */
function isInsidePrefersMedia(node) {
  let parent = node.parent
  while (parent) {
    if (parent.type === 'atrule' && parent.name === 'media' && isPrefersMedia(parent.params)) {
      return true
    }
    parent = parent.parent
  }
  return false
}

// ============================== postcss 插件 ==============================

const purifyPlugin = () => ({
  postcssPlugin: 'lh-purify-acss',

  Rule(ruleNode) {
    // prefers-* 媒体查询内的规则整体跳过：外层 AtRule 会被整体删除
    if (isInsidePrefersMedia(ruleNode)) return

    // 通配符映射（ACSS 不支持 *）：> * + * → 父规则 flex + gap；> * → 丢弃并告警
    if (mapUniversalSelector(ruleNode)) return
    if (mapChildWildcardSelector(ruleNode)) return

    ruleNode.selector = ruleNode.selector
      // :root → page（小程序无 html 根，page 是页面根选择器）
      .replace(/(^|[\s,+~])::?root(?=[\s,+~.#[\s]|$)/g, '$1page')
      // [data-theme='dark'] / [data-theme=dark] → page.dark（暗色块根选择器位置）
      // 注意：sass 会把引号属性选择器规范化为无引号形式，两种都要匹配；
      // 属性选择器本身也是 ACSS 禁用项，必须在这里消灭
      .replace(/\[data-theme=(["']?)(dark)\1\]/g, 'page.dark')

    // 标签选择器 → 类名（iconfont / image 方案）
    if (/\bsvg\b/.test(ruleNode.selector)) {
      ruleNode.selector = rewriteTagSelector(ruleNode.selector, 'svg', 'lh-iconfont')
    }
    if (/\bimg\b/.test(ruleNode.selector)) {
      ruleNode.selector = rewriteTagSelector(ruleNode.selector, 'img', 'lh-img')
    }

    // 仅 H5 的规则**直接删除**（alipay 无 uni 条件编译预处理器，
    // 包裹 #ifdef H5 只会留下死代码并违反 ACSS 白名单）。
    // 【连体规则按分片过滤（2026-11-05 修）】share 常见形态
    //   `.lh-pagination__page--active, .lh-pagination__page--active:hover:not(:disabled) { … }`
    // 早期整串判定把干净分片一并连坐删除（激活态基样式因此丢失）。
    // 改为按逗号分片：只删命中 :hover/:focus/::placeholder/[dir= 的分片，
    // 保留其余；全部分片都被删才移除整规则。
    const selectorList = ruleNode.selector.split(',')
    const keptSelectors = selectorList.filter((s) => !isH5Only(s))
    if (keptSelectors.length === 0) {
      ruleNode.remove()
      return
    }
    if (keptSelectors.length < selectorList.length) {
      ruleNode.selector = keptSelectors.join(',')
    }

    // 剩余裸标签选择器（svg / img 已改写、page 已放行）整规则删除：
    // ACSS 仅支持 page 标签选择器。@keyframes 内部的 to / from 不是选择器，跳过。
    if (!isInsideKeyframes(ruleNode) && hasBareTagSelector(ruleNode.selector)) {
      ruleNode.remove()
      return
    }

    // `:not(同族修饰类)` 剥离（ACSS 不支持 :not()，verify-acss 硬卡）
    //   `.lh-timeline__item:not(.lh-timeline__item--last)` → `.lh-timeline__item`
    //   遮蔽语义由同块内更靠后的修饰类规则接管。
    //   结构性伪类形态（`:not(:last-child)`）单独剥离登记（见下）。
    const notStripped = ruleNode.selector.replace(
      /(\.[A-Za-z_][\w-]*):not\((\.[A-Za-z_][\w-]*)\)/g,
      (match, base, modifier) => (modifier.startsWith(`${base}--`) ? base : match),
    )
    if (notStripped !== ruleNode.selector) {
      console.warn(
        `[build-styles] :not() 同族修饰类剥离：${ruleNode.selector.trim()} -> ${notStripped.trim()}`,
      )
      ruleNode.selector = notStripped
    }

    // `:not(:last-child)` 结构性剥离：`.lh-steps__item:not(:last-child)::after`
    // → `.lh-steps__item::after`，末项隐藏交给 `--line-last` 类规则接管
    const lastChildStripped = ruleNode.selector.replace(/:not\(:last-child\)/g, '')
    if (lastChildStripped !== ruleNode.selector) {
      console.warn(
        `[build-styles] :not(:last-child) 结构性剥离：${ruleNode.selector.trim()} -> ${lastChildStripped.trim()}`,
      )
      ruleNode.selector = lastChildStripped
    }

    // `:nth-child(even|odd)` → 修饰类改写（ACSS/WXSS 不支持 :nth-*，verify-acss 硬卡）。
    //   `.lh-table__row:nth-child(even)` → `.lh-table__row--even`
    //   奇偶判定改为端侧预计算补类（行数据本就经 observer 预计算，见各 table 组件）。
    //   除 even/odd 外的 nth 表达式（2n+1 等）不转换，保留命中 verify-acss 报错暴露。
    const nthRewritten = ruleNode.selector.replace(
      /(\.[A-Za-z_][\w-]*):nth-child\((even|odd)\)/g,
      (_, base, parity) => `${base}--${parity}`,
    )
    if (nthRewritten !== ruleNode.selector) {
      console.warn(
        `[build-styles] :nth-child() 修饰类改写：${ruleNode.selector.trim()} -> ${nthRewritten.trim()}`,
      )
      ruleNode.selector = nthRewritten
    }

    // 逻辑属性等值替换（ACSS 不识别 inline/start/end，MP 固定 LTR）
    rewriteLogicalDeclarations(ruleNode)
  },

  // prefers-* 媒体查询整体删除；仅 RTL 引用的 @keyframes *-rtl 同样删除
  AtRule(atRuleNode) {
    if (atRuleNode.name === 'media' && isPrefersMedia(atRuleNode.params)) {
      atRuleNode.remove()
      return
    }
    if (atRuleNode.name === 'keyframes' && /-rtl$/.test(atRuleNode.params)) {
      atRuleNode.remove()
    }
  },
})

purifyPlugin.postcss = true

async function purify(css) {
  const result = await postcss([purifyPlugin]).process(css, { from: undefined })
  return result.css
}

// ============================== 主流程 ==============================

/**
 * 组件目录名 → share scss 目录名别名（不一致时在此登记，与 uniapp 同步）
 *
 * `row` / `col`：plus 真源把 grid 拆成 row / col 两个组件，share 的样式源仍是
 * `styles/grid/index.scss`（lh-row 与 lh-col 规则在同一份 scss 里）。
 *
 * `aside` / `header` / `main` / `footer`：布局四件套是独立组件但样式与 layout 同源，
 * share 只有 `styles/layout/index.scss`（.lh-layout / .lh-layout-{aside,header,main,
 * footer} 规则），组件类名由 LH_LAYOUT_SECTION_CLASSES 复用同一批 .lh-layout-*。
 *
 * `form-item`：share 的表单样式只有 `styles/form/index.scss`，
 * lh-form 与 lh-form-item（2026-11-05 拆分）共用同一份（B3 批次起登记）。
 *
 * 【2026-11-14 增】M8 组件补齐批（19 组件）的子组件别名（对齐 wxapp M-w6~M-w12
 * 登记的同一批别名；wxapp 已有同款、uniapp 子组件走 SFC `<style src>` 复用父样式
 * 无需别名——alipay / wxapp 无组件间样式引用机制，别名到父级 scss 生成完整副本）：
 * timeline-item / skeleton-item / breadcrumb-item / step / tab-pane / menu-item /
 * sub-menu / dropdown-item / collapse-item。端专属补丁（wxapp 的
 * COMPONENT_WXSS_PATCHES）本仓不引入：结构性元素按本仓约定走模板内联 style
 * （AGENTS.md 五「AXML 类名纪律」），文本装饰经 logic 层内联 style 落到
 * text 节点（见 lh-text / lh-link logic.ts 登记）。
 */
const SCSS_NAME_ALIASES = {
  row: 'grid',
  col: 'grid',
  aside: 'layout',
  header: 'layout',
  main: 'layout',
  footer: 'layout',
  'form-item': 'form',
  'timeline-item': 'timeline',
  'skeleton-item': 'skeleton',
  'breadcrumb-item': 'breadcrumb',
  step: 'steps',
  'tab-pane': 'tabs',
  'menu-item': 'menu',
  'sub-menu': 'menu',
  'dropdown-item': 'dropdown',
  'collapse-item': 'collapse',
  // 新组件族批次 1：index-bar-group / index-bar-item 的样式在 styles/index-bar
  //（lh-index-bar__group / __anchor / __item），同 menu-item 口径生成完整副本
  'index-bar-group': 'index-bar',
  'index-bar-item': 'index-bar',
}

function getComponentNames() {
  const dir = resolvePath('src/components')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((name) => fs.statSync(path.join(dir, name)).isDirectory() && name.startsWith('lh-'))
    .map((name) => name.replace(/^lh-/, ''))
    .sort()
}

const AUTOGEN_HEADER = `/**
 * 自动生成（scripts/build-styles.mjs）：@lh-ui/share 样式源经支付宝小程序净化后的自足 ACSS。
 * 禁止手改——改样式请改 share 仓的 styles/<name>/index.scss 后重跑 pnpm build:styles。
 */
`

function resolveShareStyles() {
  // 样式源：本地联动三级守卫
  //   ① 同级 ../lh-ui-share/styles（家族布局下优先，改 share 即时生效）
  //   ② vendor/@lh-ui/share/styles（local-share-sync 已同步的产物）
  //   ③ node_modules/@lh-ui/share/styles（CI 单仓 clone 回退）
  const candidates = [
    resolvePath('../lh-ui-share/styles'),
    resolvePath('vendor/@lh-ui/share/styles'),
    resolvePath('node_modules/@lh-ui/share/styles'),
  ]
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate
  }
  throw new Error(
    '找不到 @lh-ui/share 样式源：先跑 pnpm sync:share（本地联动）或 pnpm install（npm 回退）',
  )
}

async function main() {
  const shareStyles = resolveShareStyles()
  console.log(`样式源：${shareStyles}`)

  // 1. 主题变量产物（page 选择器版）
  const themeScss = path.join(shareStyles, 'theme/index.scss')
  const themeCss = await purify(await compileScss(themeScss))
  writeFile(resolvePath('src/theme/index.acss'), `${AUTOGEN_HEADER}${themeCss}`)
  console.log('theme -> src/theme/index.acss')

  // 2. 单组件自足 ACSS（share 有对应 scss 才生成；*-group / form-item 等复用父样式，
  //    无独立 scss 的组件自然跳过不产生孤儿产物）
  const names = getComponentNames()
  let built = 0
  for (const name of names) {
    const scssName = SCSS_NAME_ALIASES[name] ?? name
    const input = path.join(shareStyles, `${scssName}/index.scss`)
    if (!fs.existsSync(input)) continue
    const css = await purify(await compileScss(input))
    writeFile(resolvePath(`src/components/lh-${name}/lh-${name}.acss`), `${AUTOGEN_HEADER}${css}`)
    built += 1
  }

  // 3. 命令式服务宿主样式：挂载点组件在 src/{message,loading}/（非组件扫描范围），
  //    单独映射 share styles/{message,loading}。目录或 scss 缺失自然跳过。
  const HOST_SCSS = [
    { dir: 'src/message', name: 'lh-message-host', scss: 'message' },
    { dir: 'src/loading', name: 'lh-loading-host', scss: 'loading' },
  ]
  let hosts = 0
  for (const { dir, name, scss } of HOST_SCSS) {
    if (!fs.existsSync(resolvePath(dir))) continue
    const input = path.join(shareStyles, `${scss}/index.scss`)
    if (!fs.existsSync(input)) continue
    const css = await purify(await compileScss(input))
    writeFile(resolvePath(`${dir}/${name}.acss`), `${AUTOGEN_HEADER}${css}`)
    hosts += 1
  }

  console.log(
    `styles built: theme + ${built} components + ${hosts} hosts -> src/theme/, components/*/lh-*.acss, {message,loading}/*-host.acss`,
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
