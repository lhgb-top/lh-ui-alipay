/**
 * 组件 properties 工具（纯函数，Vitest 可直测）
 *
 * 小程序 properties 键名保持声明形态（kebab-case 的 'label-position' 不会自动
 * 变 camelCase），而 share core 契约与 logic 层 props 接口一律 camelCase——
 * 把 properties 原样传给 logic 前必须归一，否则 kebab 字段读出来恒为 undefined
 * （lh-input 的 float label 曾因此失效，单测直传 camelCase 掩盖了该问题）。
 */

/** kebab-case → camelCase（无 '-' 的键原样返回） */
export function kebabToCamel(key: string): string {
  return key.includes('-') ? key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()) : key
}

/** properties 键归一为 camelCase（返回浅拷贝，不改原对象） */
export function normalizePropsKeys(props: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const key of Object.keys(props)) {
    out[kebabToCamel(key)] = props[key]
  }
  return out
}

/**
 * 样式对象 → 内联 style 字符串（AXML style 绑定用）。
 * share core 返回 camelCase 键（如 gridColumn），AXML style 属性是 CSS 文本，
 * 需序列化为 kebab-case（grid-column: 5 / span 8;）。
 */
export function styleToString(style: Record<string, string>): string {
  return Object.entries(style)
    .map(([key, value]) => `${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value};`)
    .join(' ')
}
