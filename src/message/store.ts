/**
 * message 命令式服务 —— 队列 store（模块级单例）
 *
 * 【模式】同 uniapp D-3 决策：小程序无 createApp / 动态挂载节点，命令式服务
 * 用「挂载点组件 + 模块级 store」——页面放 <lh-message-host />，服务调用把
 * 记录推入本 store，host 组件订阅渲染；未挂载时开发期告警。
 *
 * share 的 createMessageRecord / clampMessageQueue / resolveMessageDuration
 * 是记录生成与队列裁剪真源。
 */
import {
  clampMessageQueue,
  createMessageRecord,
} from '@lh-ui/share/lib/core/message/logic'
import type { LhMessageRecord } from '@lh-ui/share/lib/core/message/types'

/** host 组件订阅回调 */
type LhMessageListener = (records: LhMessageRecord[]) => void

/** 队列上限（share LH_MESSAGE_MAX_DEFAULT） */
export const LH_MESSAGE_HOST_MAX = 5

let seq = 0
let records: LhMessageRecord[] = []
const listeners = new Set<LhMessageListener>()
/** host 是否已挂载（未挂载时服务调用给出开发期告警） */
let hostAttached = false

/** 订阅队列变化（host 组件 attached 时调用），返回取消订阅 */
export function subscribeLhMessage(listener: LhMessageListener): () => void {
  listeners.add(listener)
  hostAttached = true
  listener(records)
  return () => {
    listeners.delete(listener)
  }
}

/** 标记 host 已卸载 */
export function notifyLhMessageHostDetached(): void {
  hostAttached = false
}

function notify() {
  for (const listener of listeners) listener(records)
}

/** 推入一条消息（服务层调用） */
export function pushLhMessage(
  options: {
    type: LhMessageRecord['type']
    content: string
    duration?: number
    showClose?: boolean
    offset?: number
    onClose?: () => void
  },
): LhMessageRecord {
  if (!hostAttached && typeof console !== 'undefined') {
    console.warn(
      '[lh-ui] message 服务未挂载：页面未放置 <lh-message-host />，消息不会显示。' +
        '请在页面 axml 放置 <lh-message-host />（开发期告警）',
    )
  }
  const record = createMessageRecord(
    {
      type: options.type,
      content: options.content,
      showClose: options.showClose ?? false,
      onClose: options.onClose,
    },
    (seq += 1),
  )
  const { kept, removed } = clampMessageQueue([...records, record], LH_MESSAGE_HOST_MAX)
  records = kept
  notify()
  // 被队列裁剪掉的记录触发其 onClose（share clampMessageQueue 契约）
  for (const removedRecord of removed) removedRecord.onClose?.()
  return record
}

/** 按 id 关闭一条 */
export function removeLhMessage(id: number): void {
  const target = records.find((record) => record.id === id)
  records = records.filter((record) => record.id !== id)
  notify()
  target?.onClose?.()
}

/** 关闭全部 */
export function clearLhMessage(): void {
  const previous = records
  records = []
  notify()
  for (const record of previous) record.onClose?.()
}

/** 读取当前队列快照（测试用） */
export function getLhMessageRecords(): LhMessageRecord[] {
  return records
}
