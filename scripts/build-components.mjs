/**
 * 组件构建（TS 源 → dist/ 可发布组件目录）
 *
 * 支付宝开发者工具的「构建 npm」把 node_modules 里的包**原样拷贝**进
 * mini_npm/，**不编译包内 TS**——所以本仓不能像 uniapp 那样发 .vue 源码，
 * 必须先把组件 TS 编译成 js 再发包。
 *
 * 流程：
 *   1. tsc -p tsconfig.build.json（emit: true）把 src 下全部 .ts → dist 下 .js + d.ts
 *   2. 把 src/components/lh-<name>/ 下的 axml / acss / json 拷贝到 dist 对应位置
 *      （acss 已由 build-styles.mjs 生成；json 是组件声明，axml 是模板）
 *   3. src/icon/iconfont.acss、src/theme/index.acss 同步到 dist（供使用方 @import）
 *
 * 产物形态（发包 files: ["dist"]）：
 *   dist/components/lh-button/lh-button.{js,d.ts,axml,acss,json}
 *   dist/index.js / dist/index.d.ts
 *   dist/theme/index.acss、dist/icon/iconfont.acss
 *
 * 使用方引入（页面 json）：
 *   "usingComponents": {
 *     "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 *   }
 * 使用方 app.acss 注入主题（ACSS @import 不解析 npm 包名，须相对 mini_npm）：
 *   @import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const resolvePath = (p) => path.resolve(root, p)

function runTsc() {
  // 直接用 node 跑仓内 typescript 入口，绕过 npx/pnpm 包装器
  // （Windows 下 spawnSync + 包装器偶发退出码 null 丢失）
  const tscBin = resolvePath('node_modules/typescript/bin/tsc')
  if (!fs.existsSync(tscBin)) {
    throw new Error(`找不到 tsc 入口：${tscBin}（先跑 pnpm install）`)
  }
  const result = spawnSync(
    process.execPath,
    [tscBin, '-p', 'tsconfig.build.json'],
    { cwd: root, stdio: 'inherit', windowsHide: true },
  )
  if (result.status !== 0) {
    throw new Error(`tsc 失败（退出码 ${result.status ?? 'null'}）`)
  }
}

/** 拷贝目录内指定后缀的文件（保留相对结构） */
function copyFilesByExt(srcDir, destDir, exts) {
  if (!fs.existsSync(srcDir)) return 0
  let count = 0
  for (const name of fs.readdirSync(srcDir)) {
    const src = path.join(srcDir, name)
    const dest = path.join(destDir, name)
    if (fs.statSync(src).isDirectory()) {
      count += copyFilesByExt(src, dest, exts)
    } else if (exts.some((ext) => name.endsWith(ext))) {
      fs.mkdirSync(destDir, { recursive: true })
      fs.copyFileSync(src, dest)
      count += 1
    }
  }
  return count
}

/**
 * 镜像产物到 demo 工程（miniapp/mini_npm/@lh-ui/alipay）。
 *
 * dist/ 在 miniprogramRoot（miniapp/）之外，开发者工具不会编译它，
 * demo 页也不能用相对路径引用。这里把 dist 与 share 的运行时产物镜像到
 * miniapp/mini_npm/——**完全模拟开发者工具「构建 npm」的产物形态**，
 * demo 页用 npm 风格路径（@lh-ui/alipay/... / @lh-ui/share/...）引用，
 * 与使用方工程的消费形态一致。
 */
function syncDemo() {
  const npmDir = resolvePath('miniapp/mini_npm')
  fs.rmSync(path.join(npmDir, '@lh-ui'), { recursive: true, force: true })

  // 1. 镜像本仓 dist（复刻「构建 npm」对整个包的拷贝形态：
  //    包根保留 package.json（开发者工具按包识别 + main 入口），dist/ 原样嵌套，
  //    demo 页以发包标准形态 @lh-ui/alipay/dist/... 引用，与使用方工程一致）
  const dest = path.join(npmDir, '@lh-ui/alipay')
  fs.mkdirSync(dest, { recursive: true })
  fs.copyFileSync(resolvePath('package.json'), path.join(dest, 'package.json'))
  const mirrored = copyFilesByExt(resolvePath('dist'), path.join(dest, 'dist'), [
    '.js',
    '.d.ts',
    '.axml',
    '.acss',
    '.json',
  ])

  // 2. 镜像 share 运行时产物（组件 require '@lh-ui/share/lib/...'）
  //    本地联动三级守卫：兄弟仓 → vendor → node_modules
  const shareCandidates = [
    resolvePath('../lh-ui-share'),
    resolvePath('vendor/@lh-ui/share'),
    resolvePath('node_modules/@lh-ui/share'),
  ]
  const shareSrc = shareCandidates.find((p) => fs.existsSync(path.join(p, 'lib')))
  if (shareSrc) {
    const shareDest = path.join(npmDir, '@lh-ui/share')
    fs.mkdirSync(shareDest, { recursive: true })
    // 运行时只需 lib（cjs）；share package.json 一起带（开发者工具识别包用）
    copyFilesByExt(path.join(shareSrc, 'lib'), path.join(shareDest, 'lib'), ['.js'])
    const sharePkg = path.join(shareSrc, 'package.json')
    if (fs.existsSync(sharePkg)) fs.copyFileSync(sharePkg, path.join(shareDest, 'package.json'))
  } else {
    console.warn('⚠️  demo 镜像：未找到 share 产物（lib/），demo 跑起来会报 require 失败')
  }

  console.log(`demo 镜像：${mirrored} 个文件 -> miniapp/mini_npm/@lh-ui/alipay`)
}

function main() {
  // 0. 清理旧产物（保证无残留孤儿文件）
  fs.rmSync(resolvePath('dist'), { recursive: true, force: true })

  // 1. tsc 编译 src 下全部 .ts（含组件 js、index、d.ts、icon-map.ts）
  runTsc()

  // 2. 拷贝静态四件套（axml / acss / json）到 dist
  const copied = copyFilesByExt(resolvePath('src'), resolvePath('dist'), ['.axml', '.acss', '.json'])

  // 3. 汇报
  const components = fs.existsSync(resolvePath('dist/components'))
    ? fs.readdirSync(resolvePath('dist/components')).filter((n) => n.startsWith('lh-'))
    : []
  console.log(`components built: ${components.length} 个组件目录（静态文件 ${copied} 个）-> dist/`)
  if (components.length === 0) {
    console.warn('⚠️  dist/components 为空——src/components/ 下还没有组件')
  }

  // 4. 镜像到 demo 工程
  syncDemo()
}

// main() 是同步函数，不能用 .catch，用 try/catch 兜底
try {
  main()
} catch (error) {
  console.error(error)
  process.exit(1)
}
