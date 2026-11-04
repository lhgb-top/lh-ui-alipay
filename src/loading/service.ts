/**
 * loading 命令式服务出口（与 plus / react / uniapp 的服务命名对齐）
 *
 *   openLhLoading({ text: '加载中' }) → closeLhLoading()
 */
export { closeLhLoading, showLhLoading } from './store'
export type { LhLoadingState } from './store'
