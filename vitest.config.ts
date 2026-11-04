/**
 * vitest 配置
 *
 * 组件逻辑层单测（Component options 工厂抽成纯函数，无需唤起小程序运行时）。
 * `@lh-ui/share/lib/*` 的解析带存在性守卫（家族本地联动）：
 *   ① 同级兄弟仓 ../lh-ui-share/lib（改 share 源码 build 后即时生效）
 *   ② vendor/@lh-ui/share/lib（local-share-sync 同步产物）
 *   ③ node_modules/@lh-ui/share/lib（pnpm install 后的 npm 回退）
 */
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitest/config'

// vitest 保证 cwd = 配置根（启动日志即仓库根），import.meta.url 在 vitest 的
// config 加载语境不可靠，故不用它
const root = process.cwd()
const resolvePath = (p) => path.resolve(root, p)

function shareLibAlias() {
  const candidates = [
    path.join(resolvePath('../lh-ui-share'), 'lib'),
    resolvePath('vendor/@lh-ui/share/lib'),
  ]
  const found = candidates.find((p) => fs.existsSync(p))
  if (found) {
    console.log(`[vitest] 本地联动：@lh-ui/share/lib -> ${path.relative(root, found)}`)
    return [{ find: /^@lh-ui\/share\/lib\//, replacement: `${found}/` }]
  }
  console.log('[vitest] 未联动兄弟仓 share 产物，走 node_modules 解析')
  return []
}

export default defineConfig({
  resolve: {
    alias: shareLibAlias(),
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.spec.ts'],
    globals: true,
  },
})
