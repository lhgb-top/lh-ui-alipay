/**
 * loading 命令式服务 —— 全屏遮罩 store（模块级单例）
 *
 * 【模式】同 message（uniapp D-3）：小程序无动态挂载节点，页面放
 * <lh-loading-host />，服务调用推入本 store，host 订阅渲染。
 * 与 plus / react 的 loading 服务对齐：单例遮罩，close 句柄关闭。
 *
 * share 的 getLoadingClassNames 类名计算真源（fullscreen / with-text）。
 */
import { getLoadingClassNames } from '@lh-ui/share/lib/core/loading/logic'

/** loading 展示状态（类名计算入参） */
export interface LhLoadingState {
  visible: boolean
  text: string
  spinner: boolean
  background: string
  fullscreen: boolean
}

/** host 组件订阅回调 */
type LhLoadingListener = (state: LhLoadingState) => void

let state: LhLoadingState = {
  visible: false,
  text: '',
  spinner: true,
  background: '',
  fullscreen: true,
}

const listeners = new Set<LhLoadingListener>()
let hostAttached = false

/** 订阅状态变化（host 组件 attached 时调用），返回取消订阅 */
export function subscribeLhLoading(listener: LhLoadingListener): () => void {
  listeners.add(listener)
  hostAttached = true
  listener(state)
  return () => {
    listeners.delete(listener)
  }
}

/** 标记 host 已卸载 */
export function notifyLhLoadingHostDetached(): void {
  hostAttached = false
}

/** 计算遮罩 class 列表（share getLoadingClassNames 真源） */
export function getLoadingClasses(current: LhLoadingState = state): string[] {
  return getLoadingClassNames({ fullscreen: current.fullscreen, withText: Boolean(current.text) })
}

/** 打开遮罩（服务层调用） */
export function showLhLoading(options: {
  text?: string
  background?: string
  spinner?: boolean
} = {}): void {
  if (!hostAttached && typeof console !== 'undefined') {
    console.warn(
      '[lh-ui] loading 服务未挂载：页面未放置 <lh-loading-host />，遮罩不会显示。' +
        '请在页面 axml 放置 <lh-loading-host />（开发期告警）',
    )
  }
  state = {
    visible: true,
    text: options.text ?? '',
    background: options.background ?? '',
    spinner: options.spinner ?? true,
    fullscreen: true,
  }
  for (const listener of listeners) listener(state)
}

/** 关闭遮罩 */
export function closeLhLoading(): void {
  state = { ...state, visible: false }
  for (const listener of listeners) listener(state)
}

/** 读取当前状态快照（测试用） */
export function getLhLoadingState(): LhLoadingState {
  return state
}
