/**
 * 从 CHANGELOG.md 截取指定版本段落，生成 GitHub Release 正文。
 *
 * 【同源登记】与 lh-ui-uniapp/scripts/release-notes.mjs 同源（A 型）。
 *
 * CHANGELOG 只增不减，master 上含全部历史版本段落，任意历史版本都能提取。
 * 用法：node scripts/release-notes.mjs <version> > release-notes.md
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const changelogPath = path.resolve(__dirname, '..', 'CHANGELOG.md')

const version = process.argv[2]
if (!version) {
  console.error('用法：node scripts/release-notes.mjs <version>')
  process.exit(1)
}

if (!fs.existsSync(changelogPath)) {
  console.error(`CHANGELOG.md 不存在（先跑 pnpm changeset:version 生成）`)
  process.exit(1)
}

const text = fs.readFileSync(changelogPath, 'utf-8')
const anchor = `## ${version}`
const start = text.indexOf(anchor)
if (start === -1) {
  console.error(`CHANGELOG.md 中未找到版本段落「${anchor}」`)
  process.exit(1)
}

// 取到下一个 ## 段落（或文件尾）
const rest = text.slice(start + anchor.length)
const nextHeading = rest.indexOf('\n## ')
const body = nextHeading === -1 ? rest : rest.slice(0, nextHeading)

const date = new Date().toISOString().slice(0, 10)
process.stdout.write(`## ${version}${body.trimEnd()}\n\n> 📅 ${date} · npm 包 [@lh-ui/alipay@${version}](https://www.npmjs.com/package/@lh-ui/alipay/v/${version})\n`)
