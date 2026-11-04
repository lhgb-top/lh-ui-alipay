/**
 * ACSS 白名单门禁（CI 硬卡）
 *
 * 【同源登记】本脚本与 lh-ui-uniapp/scripts/verify-wxss.mjs、
 * lh-ui-wxapp/scripts/verify-wxss.mjs 同源（三端同步：uniapp / wxapp / alipay，
 * 改动需三仓同步）。与 wxapp 版的差异（R3）：规则集是**支付宝 ACSS 基线**，
 * 不复用微信 WXSS 规则集原文——支付宝 ACSS 与 WXSS 的支持面高度重叠
 * （均不支持通配符 / 属性选择器 / :not() / 标签选择器），但细节差异
 * （伪类支持等）需支付宝开发者工具实测后在此回填。
 *
 * 与 uniapp 版的差异：alipay 产物无 `#ifdef H5` 条件编译注释（无 uni 预处理器），
 * 故无需豁免区逻辑——build-styles.mjs 对 H5-only 规则是**直接删除**的，
 * 产物里出现即判定违规。
 *
 * 净化后的产物（src/theme/index.acss、src/icon/iconfont.acss、各组件
 * lh-<name>.acss 与命令式服务宿主 lh-*-host.acss）要进支付宝小程序，必须满足
 * ACSS 选择器白名单。本脚本做
 * **违规扫描**（而非全量白名单判定），命中即报错并列出文件:行号，便于定位
 * 是净化脚本漏了规则，还是 share 源新增了非法选择器。
 *
 * 规则（基线，标【实测】的条目以支付宝开发者工具验证为准）：
 *   - 禁用：`*` 通配、属性选择器 `[...]`、`:not()`、`:nth-*`、标签选择器
 *     （page 除外）、`html` / `body`、`:hover` / `:focus*` / `::placeholder`、
 *     `@media (prefers-*)`
 *
 * 用法：pnpm verify:acss（pnpm build 之后跑）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const resolvePath = (p) => path.resolve(root, p)

const targets = [resolvePath('src/theme/index.acss'), resolvePath('src/icon/iconfont.acss')]

function collectComponentStyles() {
  const dir = resolvePath('src/components')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((name) => fs.statSync(path.join(dir, name)).isDirectory())
    .map((name) => path.join(dir, name, `lh-${name.replace(/^lh-/, '')}.acss`))
    .filter((file) => fs.existsSync(file))
}

/**
 * 命令式服务宿主样式（2026-11-04 三仓同步）：挂载点组件在 src/{message,loading}/，
 * 其 lh-*-host.acss 与组件产物同级进门禁；目录/产物不存在时自然跳过。
 */
function collectHostStyles() {
  const HOSTS = [
    ['src/message', 'lh-message-host'],
    ['src/loading', 'lh-loading-host'],
  ]
  return HOSTS.map(([dir, name]) => resolvePath(`${dir}/${name}.acss`)).filter((file) =>
    fs.existsSync(file),
  )
}

// 每条违规规则：[正则, 说明]
const RULES = [
  [/\*(?![\w-])/g, '通配符选择器（ACSS 不支持）'],
  [/\[[^\]]*=/g, '属性选择器（ACSS 不支持）'],
  [/:not\(/g, ':not() 伪类（ACSS 不支持）'],
  [/:nth-/g, ':nth-* 伪类（ACSS 不支持）'],
  [/(?:^|[\s,+~>])(?:html|body)(?=[\s.+~,#>{]|$)/g, 'html/body 标签选择器（ACSS 不支持）'],
  [/::placeholder/g, '::placeholder 伪元素（MP 不支持，应走 placeholder-style）'],
  [/:hover\b/g, ':hover 伪类（仅 H5，应在 build-styles 删除）'],
  [/:focus(?:-visible)?\b/g, ':focus 伪类（仅 H5，应在 build-styles 删除）'],
  [/@media\s*\(\s*prefers-/g, '@media prefers-* 查询（仅 H5，应在 build-styles 删除）'],
]

// 标签选择器：除 page 外的裸标签（div/span/svg 等）
// 【实测】支付宝 ACSS 的 page 选择器支持以支付宝开发者工具验证为准
const TAG_SELECTOR = /(?:^|[\s,+~>])([a-zA-Z][\w-]*)(?=[\s.+~,#>{]|$)/g
const ALLOWED_TAGS = new Set(['page'])

/**
 * 剥离 CSS 文本中的注释（本仓产物无 uni 条件编译注释，全剥离）。
 * 不剥离会把注释里的星号-斜杠、`<lh-input>` 这类文字误判为选择器违规。
 */
function stripComments(text) {
  const out = []
  let i = 0
  while (i < text.length) {
    if (text.startsWith('/*', i)) {
      const end = text.indexOf('*/', i + 2)
      i = end === -1 ? text.length : end + 2
    } else if (text.startsWith('//', i)) {
      const nl = text.indexOf('\n', i)
      i = nl === -1 ? text.length : nl
    } else {
      out.push(text[i])
      i += 1
    }
  }
  return out.join('')
}

function analyze(file, rawText, problems) {
  // url() 里可能内联 data-URI（含 svg 源码），不能当选择器扫
  const text = stripComments(rawText).replace(/url\([^)]*\)/g, 'url()')
  const lines = text.split(/\r?\n/)
  const rawLines = rawText.split(/\r?\n/)

  lines.forEach((line, index) => {
    // 跳过不含选择器的行：声明、@font-face/@keyframes 头、关键帧的 to/from/百分比、
    // @import、空行等（@keyframes 块内不是选择器，否则会把 to / 动画名误判为标签）
    if (/^\s*([-\w]+\s*:|@[\w-]+|to\s*\{|from\s*\{|[\d.]+%\s*\{|source\s*:|}|$)/.test(line)) return

    const raw = rawLines[index] ?? line
    for (const [re, desc] of RULES) {
      re.lastIndex = 0
      if (re.test(line)) {
        problems.push(`${file}:${index + 1} ${desc}\n    ${raw.trim()}`)
      }
    }

    TAG_SELECTOR.lastIndex = 0
    let match
    while ((match = TAG_SELECTOR.exec(line))) {
      if (!ALLOWED_TAGS.has(match[1])) {
        problems.push(`${file}:${index + 1} 标签选择器 <${match[1]}>（ACSS 仅支持 page）\n    ${raw.trim()}`)
      }
    }
  })
}

function main() {
  const files = [...targets, ...collectComponentStyles(), ...collectHostStyles()]
  const problems = []

  for (const file of files) {
    if (!fs.existsSync(file)) {
      problems.push(`${file} 不存在（先跑 pnpm build:styles）`)
      continue
    }
    analyze(file, fs.readFileSync(file, 'utf-8'), problems)
  }

  if (problems.length > 0) {
    console.error(`\n❌ ACSS 门禁失败：${problems.length} 处违规\n`)
    problems.forEach((p) => console.error(p + '\n'))
    process.exit(1)
  }

  console.log(`✅ ACSS 门禁通过：${files.length} 个产物文件零违规`)
}

main()
