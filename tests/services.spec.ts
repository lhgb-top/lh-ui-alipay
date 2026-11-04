/**
 * message / loading 命令式服务的 store 行为单测（挂载点模式）
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearLhMessage,
  getLhMessageRecords,
  notifyLhMessageHostDetached,
  pushLhMessage,
  removeLhMessage,
  subscribeLhMessage,
} from '../src/message/store'
import {
  closeLhLoading,
  getLhLoadingState,
  notifyLhLoadingHostDetached,
  showLhLoading,
  subscribeLhLoading,
} from '../src/loading/store'
import { openLhMessage } from '../src/message/service'

describe('message store（挂载点模式）', () => {
  beforeEach(() => {
    clearLhMessage()
    notifyLhMessageHostDetached()
  })

  it('push 后订阅者收到记录，loading 语义默认不自动关闭', () => {
    const seen: unknown[] = []
    const unsubscribe = subscribeLhMessage((records) => seen.push([...records]))
    const handle = openLhMessage({ type: 'loading', content: '加载中' })
    expect(getLhMessageRecords().length).toBe(1)
    expect(getLhMessageRecords()[0].duration).toBe(0)
    expect(seen.length).toBeGreaterThanOrEqual(1)
    handle.close()
    expect(getLhMessageRecords().length).toBe(0)
    unsubscribe()
  })

  it('loading 以外语义默认 3000ms（share resolveMessageDuration 真源）', () => {
    subscribeLhMessage(() => {})
    pushLhMessage({ type: 'success', content: '成功' })
    expect(getLhMessageRecords()[0].duration).toBe(3000)
  })

  it('队列超限裁剪（max 5）并触发被移除项的 onClose', () => {
    subscribeLhMessage(() => {})
    const onClose = vi.fn()
    for (let i = 0; i < 6; i += 1) {
      pushLhMessage({ type: 'info', content: `m${i}`, onClose: i === 0 ? onClose : undefined })
    }
    expect(getLhMessageRecords().length).toBe(5)
    expect(getLhMessageRecords()[0].content).toBe('m1')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('remove 触发 onClose；clear 全部触发', () => {
    subscribeLhMessage(() => {})
    const onClose1 = vi.fn()
    const onClose2 = vi.fn()
    const r1 = pushLhMessage({ type: 'info', content: 'a', onClose: onClose1 })
    const r2 = pushLhMessage({ type: 'info', content: 'b', onClose: onClose2 })
    removeLhMessage(r1.id)
    expect(onClose1).toHaveBeenCalledTimes(1)
    expect(onClose2).not.toHaveBeenCalled()
    expect(getLhMessageRecords().map((r) => r.id)).toEqual([r2.id])
    clearLhMessage()
    expect(onClose2).toHaveBeenCalledTimes(1)
    expect(getLhMessageRecords().length).toBe(0)
  })

  it('未挂载 host 时服务调用只给开发期告警（不抛错）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    pushLhMessage({ type: 'info', content: 'x' })
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
    clearLhMessage()
  })
})

describe('loading store（挂载点模式）', () => {
  beforeEach(() => {
    closeLhLoading()
    notifyLhLoadingHostDetached()
  })

  it('show / close 驱动订阅状态', () => {
    const states: unknown[] = []
    const unsubscribe = subscribeLhLoading((state) => states.push({ ...state }))
    showLhLoading({ text: '加载中' })
    expect(getLhLoadingState().visible).toBe(true)
    expect(getLhLoadingState().text).toBe('加载中')
    closeLhLoading()
    expect(getLhLoadingState().visible).toBe(false)
    expect(states.length).toBeGreaterThanOrEqual(2)
    unsubscribe()
  })

  it('未挂载 host 时服务调用只告警不抛错', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    showLhLoading()
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
    closeLhLoading()
  })
})
