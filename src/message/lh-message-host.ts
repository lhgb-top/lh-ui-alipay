/**
 * lh-message-host —— message 命令式服务的挂载点组件
 *
 * 【模式】同 uniapp D-3：小程序无动态挂载节点，页面 axml 放
 * <lh-message-host /> 即可使用 openLhMessage 服务。
 * host 订阅 store 队列渲染；自动关闭由 host 的定时器处理（setTimeout
 * 到 duration 后调 removeLhMessage）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../types/alipay'
import { getMessageClassNames } from '@lh-ui/share/lib/core/message/logic'
import type { LhMessageRecord } from '@lh-ui/share/lib/core/message/types'
import { removeLhMessage, subscribeLhMessage, notifyLhMessageHostDetached } from './store'

interface LhMessageHostInstance extends AlipayComponentInstance {
  renderRecords(records: LhMessageRecord[]): void
  unsubscribe?: () => void
  timers: Map<number, ReturnType<typeof setTimeout>>
}

export function createLhMessageHostOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    data: {
      items: [] as Array<{
        record: LhMessageRecord
        classes: string[]
        iconName: string
      }>,
    },

    lifetimes: {
      attached(this: LhMessageHostInstance) {
        this.timers = new Map()
        this.unsubscribe = subscribeLhMessage((records) => this.renderRecords(records))
      },
      detached(this: LhMessageHostInstance) {
        // 清理未触发的自动关闭定时器，避免 detached 后还推 setData
        for (const timer of this.timers.values()) clearTimeout(timer)
        this.timers.clear()
        this.unsubscribe?.()
        notifyLhMessageHostDetached()
      },
    },

    methods: {
      renderRecords(this: LhMessageHostInstance, records: LhMessageRecord[]) {
        const items = records.map((record) => ({
          record,
          classes: getMessageClassNames({ type: record.type, showClose: record.showClose }),
          iconName: record.type === 'loading' ? 'loading' : '',
        }))
        this.setData({ items })

        // 自动关闭定时器（duration 0 = 不自动关闭；loading 未设 duration 不关）
        for (const record of records) {
          if (record.duration > 0 && !this.timers.has(record.id)) {
            this.timers.set(
              record.id,
              setTimeout(() => {
                this.timers.delete(record.id)
                removeLhMessage(record.id)
              }, record.duration),
            )
          }
        }
      },
      onCloseItem(this: LhMessageHostInstance, event: { currentTarget?: { dataset?: { id?: string } } }) {
        const id = Number(event.currentTarget?.dataset?.id)
        if (!Number.isNaN(id)) removeLhMessage(id)
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMessageHostOptions())
}
