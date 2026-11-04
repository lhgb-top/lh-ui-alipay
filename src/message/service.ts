/**
 * message 命令式服务 —— openLhMessage 与语义快捷方法
 *
 * 【契约】与 plus / react / uniapp 的服务出口对齐：
 *   const close = openLhMessage({ type: 'success', content: '保存成功' })
 *   openLhMessage.success('保存成功') 等快捷形态
 * 返回 close 句柄（提前关闭）；duration 到期由 host 组件定时器调 removeLhMessage。
 */
import {
  pushLhMessage,
  removeLhMessage,
} from './store'
import type { LhMessageRecord } from '@lh-ui/share/lib/core/message/types'

/** 服务选项（与各端 openMessage 选项对齐） */
export interface LhMessageOptions {
  type?: LhMessageRecord['type']
  content: string
  duration?: number
  showClose?: boolean
  offset?: number
  onClose?: () => void
}

/** 服务句柄 */
export interface LhMessageHandle {
  close: () => void
}

function open(options: LhMessageOptions): LhMessageHandle {
  const record = pushLhMessage({
    type: options.type ?? 'info',
    content: options.content,
    duration: options.duration,
    showClose: options.showClose ?? false,
    offset: options.offset,
    onClose: options.onClose,
  })
  return { close: () => removeLhMessage(record.id) }
}

export const openLhMessage = Object.assign(open, {
  success: (content: string, options?: Omit<LhMessageOptions, 'type' | 'content'>) =>
    open({ ...options, type: 'success', content }),
  warning: (content: string, options?: Omit<LhMessageOptions, 'type' | 'content'>) =>
    open({ ...options, type: 'warning', content }),
  error: (content: string, options?: Omit<LhMessageOptions, 'type' | 'content'>) =>
    open({ ...options, type: 'error', content }),
  info: (content: string, options?: Omit<LhMessageOptions, 'type' | 'content'>) =>
    open({ ...options, type: 'info', content }),
  danger: (content: string, options?: Omit<LhMessageOptions, 'type' | 'content'>) =>
    open({ ...options, type: 'danger', content }),
  loading: (content: string, options?: Omit<LhMessageOptions, 'type' | 'content'>) =>
    open({ ...options, type: 'loading', content }),
})
