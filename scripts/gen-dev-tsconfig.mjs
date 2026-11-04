/**
 * typecheck 联动兄弟仓源码（gen-dev-tsconfig.mjs）
 *
 * 【同源登记】机制对齐 lh-ui-uniapp / lh-ui-react 的同名脚本（家族模式）：
 * tsc 不吃 vite alias，typecheck 时把 `@lh-ui/share` 的解析指向兄弟仓，
 * 改 share 即时检出类型漂移。
 *
 * 映射策略（与 build 用的 tsconfig.json paths 同构，多一级本地源码联动）：
 *   - `@lh-ui/share/lib/*`（组件源里的运行时引用路径）：
 *     ① 兄弟仓 ../lh-ui-share/es（要求 share 已 pnpm build，与 local-share-sync 语义一致）
 *     ② vendor/@lh-ui/share/es（local-share-sync 已同步的产物）
 *     ③ node_modules/@lh-ui/share/es（CI 单仓 clone 回退）
 *   - `@lh-ui/share` 根与 `@lh-ui/share/*` 子路径：在家族布局下额外指向
 *     ../lh-ui-share/src 源码（types-only import 会被 tsc 擦除，不影响运行时）。
 *
 * 生成 tsconfig.dev.json（gitignore）：继承 tsconfig.json，追加 tests include。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const resolvePath = (p) => path.resolve(root, p)

function main() {
  const base = JSON.parse(fs.readFileSync(resolvePath('tsconfig.json'), 'utf-8'))

  const localSrc = resolvePath('../lh-ui-share/src')
  const localEs = resolvePath('../lh-ui-share/es')
  const vendoredEs = resolvePath('vendor/@lh-ui/share/es')
  const npmEs = resolvePath('node_modules/@lh-ui/share/es')

  const rel = (p) => path.relative(root, p).replaceAll('\\', '/')

  const libCandidates = [localEs, vendoredEs, npmEs]
    .filter((p) => fs.existsSync(p))
    .map((p) => `${rel(p)}/*`)
  const paths = {
    '@lh-ui/share/lib/*': libCandidates,
  }
  if (fs.existsSync(localSrc)) {
    paths['@lh-ui/share'] = [rel(localSrc)]
    paths['@lh-ui/share/*'] = [`${rel(localSrc)}/*`, ...libCandidates]
    console.log('typecheck 联动：@lh-ui/share -> ../lh-ui-share/src（本地源码）')
  } else {
    console.log('typecheck 未联动兄弟仓源码（@lh-ui/share/lib/* 走 es 产物三级回退）')
  }

  const devConfig = {
    ...base,
    compilerOptions: {
      ...base.compilerOptions,
      noEmit: true,
      // 覆盖 base 的 rootDir/outDir：dev 配置同时 include src 与 tests，
      // 沿用 rootDir='src' 会把 tests 报为「not under rootDir」（TS6059）
      rootDir: undefined,
      outDir: undefined,
      paths,
      types: ['node', 'vitest/globals'],
    },
    include: [...(base.include ?? []), 'tests/**/*.ts'],
    exclude: ['node_modules', 'dist', 'miniapp', 'docs', 'vendor'],
  }

  fs.writeFileSync(resolvePath('tsconfig.dev.json'), JSON.stringify(devConfig, null, 2) + '\n', 'utf-8')
  console.log('生成 tsconfig.dev.json（gitignore）')
}

main()
