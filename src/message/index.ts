/**
 * message 命令式服务出口（与 plus / react / uniapp 的服务命名对齐）
 */
export { openLhMessage } from './service'
export type { LhMessageHandle, LhMessageOptions } from './service'
export { LH_MESSAGE_HOST_MAX, clearLhMessage, getLhMessageRecords } from './store'
