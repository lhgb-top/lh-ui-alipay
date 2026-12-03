/**
 * docs 模拟器样式构建（仓内 docs 专用，**非三端同步脚本**）
 *
 * 把 build:styles 产出的净化 ACSS（CSS 子集、px 直出）复用为 docs 站模拟器样式
 * （计划 §九「样式由净化后的 ACSS 直接复用——模拟保真度高」的落地）：
 *
 *   1. 汇集 src/theme/index.acss（page 令牌）+ src/icon/iconfont.acss（base64 字体）
 *      + src/components 下各组件 lh-<name>.acss（组件 BEM 规则）
 *   2. 作用域映射：`page` 选择器 → `.sim-frame`（浏览器无 page 标签；模拟器 HTML
 *      全部写在 .sim-frame 内，令牌沿级联生效，.sim-frame.dark 演示暗色）
 *   3. 输出 docs/.vitepress/theme/lh-styles.css（自动生成产物，gitignore，禁手改）
 *
 * docs 页面的模拟器 HTML 直接用真实 lh-* 类（如 lh-button lh-button--primary），
 * 与 demo 工程共享同一份类名与令牌；「非真机渲染」声明条（sim-note）照挂。
 *
 * 用法：pnpm build:assets && pnpm build:docs-styles（docs:dev / docs:build 已前置）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const resolvePath = (p) => path.resolve(root, p)

const AUTOGEN_HEADER = `/**
 * 自动生成（scripts/build-docs-styles.mjs）：净化 ACSS 的浏览器版（docs 模拟器专用）。
 * 禁止手改——重跑 pnpm build:docs-styles 再生；改样式请改 share 仓 styles/<name>/index.scss。
 */

`

/** 汇集进模拟器样式单文件的产物清单（顺序即优先级：令牌最先） */
function collectWxss() {
  const files = ['src/theme/index.acss', 'src/icon/iconfont.acss']

  const dir = resolvePath('src/components')
  if (fs.existsSync(dir)) {
    files.push(
      ...fs
        .readdirSync(dir)
        .filter((name) => fs.statSync(path.join(dir, name)).isDirectory() && name.startsWith('lh-'))
        .sort()
        .map((name) => `src/components/${name}/lh-${name.replace(/^lh-/, '')}.acss`),
    )
  }
  return files
}

/**
 * page 选择器 → .sim-frame（与 build-styles 的 :root→page 同款边界正则：
 * 前缀必须是选择器边界，后跟 . # 或空白/结尾；`page-fade` 这类连字符名不受影响）
 */
function toSimScope(css) {
  return css.replace(/(^|[\s,+~>])page(?=[\s.+~#[\s]|$)/g, '$1.sim-frame')
}

function main() {
  // 纯内联样式组件（如 lh-root-portal，share 无样式源且无构建期补丁）没有 acss
  // 产物：自然跳过（2026-11-14 M8 补齐批登记；此前形态为缺产物直接报错）
  const available = collectWxss().filter((f) => fs.existsSync(resolvePath(f)))
  const missing = collectWxss().filter((f) => !fs.existsSync(resolvePath(f)))
  if (missing.length > 0) {
    console.warn(`无 acss 产物组件跳过（纯内联样式形态）：${missing.join('、')}`)
  }

  const css = available
    .map((f) => toSimScope(fs.readFileSync(resolvePath(f), 'utf-8').trim()))
    .join('\n\n')

  const out = resolvePath('docs/.vitepress/theme/lh-styles.css')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, AUTOGEN_HEADER + css + '\n', 'utf-8')

  const size = fs.statSync(out).size
  console.log(`docs 模拟器样式：${available.length} 个产物 -> docs/.vitepress/theme/lh-styles.css（${(size / 1024).toFixed(1)} KB）`)
}

main()
