/**
 * share 本地联动同步（三级存在性守卫）
 *
 * 【同源登记】机制对齐原生血脉的 link-tokens（家族 D18 惯例）：小程序不经 vite，
 * 没有 alias 联调通路，本地联动改为把兄弟仓 `lh-ui-share` 的构建产物（es/ + lib/）
 * **复制**（非 symlink——开发者工具 npm 构建可能扫不到 symlink）到本仓 gitignore
 * 的 vendor/ 目录。家族最高约束：兄弟仓在场时不得绕过本地源码去依赖 npm 产物。
 *
 * 三级守卫：
 *   ① 同级 ../lh-ui-share 存在 dist 产物（es/ + lib/）→ 复制到 vendor/@lh-ui/share/
 *   ② 否则用 node_modules/@lh-ui/share（pnpm i 装的 npm 包，CI 单仓 clone 的回退）
 *   ③ 都没有 → 明确报错（share 仓存在但未构建时提醒先跑 pnpm build）
 *
 * 编译期与运行期的解析统一：
 *   - vitest / 类型检查 / 构建脚本：优先读 vendor/（存在时）
 *   - 组件运行时引用固定 '@lh-ui/share/lib/core/<name>/logic'：
 *     使用方工程（开发者工具 npm 构建）解析 node_modules 的包；
 *     本仓 demo 工程（miniapp/）由其自身的 npm 依赖解析
 *     （miniapp/package.json 声明 @lh-ui/share，开发者工具构建 npm 生成
 *      mini_npm/）
 *
 * 用法：pnpm sync:share（build / test 前置钩子也会调用）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const resolvePath = (p) => path.resolve(root, p)

const SHARE_REPO = resolvePath('../lh-ui-share')
const VENDOR = resolvePath('vendor/@lh-ui/share')
const NODE_MODULES_SHARE = resolvePath('node_modules/@lh-ui/share')

/** 递归复制目录（过滤 .DS_Store 等） */
function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === '.DS_Store') continue
    const s = path.join(src, entry.name)
    const d = path.join(dest, entry.name)
    if (entry.isDirectory()) copyDirSync(s, d)
    else fs.copyFileSync(s, d)
  }
}

/** 统计目录字节数（用于日志） */
function dirSize(dir) {
  let total = 0
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) total += dirSize(p)
    else total += fs.statSync(p).size
  }
  return total
}

function main() {
  const hasLocalRepo = fs.existsSync(SHARE_REPO)
  const localEs = path.join(SHARE_REPO, 'es')
  const localLib = path.join(SHARE_REPO, 'lib')
  const localReady = hasLocalRepo && fs.existsSync(localEs) && fs.existsSync(localLib)
  const hasNpm = fs.existsSync(NODE_MODULES_SHARE)

  // ① 同级 share 仓产物
  if (localReady) {
    fs.rmSync(VENDOR, { recursive: true, force: true })
    copyDirSync(localEs, path.join(VENDOR, 'es'))
    copyDirSync(localLib, path.join(VENDOR, 'lib'))
    // share 仓有 styles 源时一并同步（build-styles 优先读它）
    const localStyles = path.join(SHARE_REPO, 'styles')
    if (fs.existsSync(localStyles)) copyDirSync(localStyles, path.join(VENDOR, 'styles'))
    const kb = Math.round(dirSize(VENDOR) / 1024)
    console.log(`✅ 本地联动：../lh-ui-share 产物 → vendor/@lh-ui/share（${kb} KB）`)
    return
  }

  // 清理可能残留的 vendor（本地仓不在场时不能留着过期产物）
  fs.rmSync(VENDOR, { recursive: true, force: true })

  // ② npm 回退（CI 单仓 clone 等场景）
  if (hasNpm) {
    console.log('ℹ️  本地联动：未发现同级 lh-ui-share 产物，回退到 node_modules/@lh-ui/share（npm 包）')
    if (hasLocalRepo) {
      console.warn(
        `⚠️  兄弟仓 ../lh-ui-share 在场但缺少 es/ 或 lib/ 构建产物——请先在 share 仓跑 pnpm build，` +
          `再回本仓跑 pnpm sync:share（家族最高约束：兄弟仓在场时不得绕过本地源码）`,
      )
    }
    return
  }

  // ③ 都没有：明确报错
  console.error(
    '❌ 找不到 @lh-ui/share：既无同级 ../lh-ui-share 产物，也无 node_modules/@lh-ui/share。\n' +
      '   家族布局下请确认兄弟仓在场并已 pnpm build；独立工程请先 pnpm install。',
  )
  process.exit(1)
}

main()
