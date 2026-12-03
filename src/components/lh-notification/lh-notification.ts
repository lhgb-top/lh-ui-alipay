/**
 * lh-notification —— 支付宝小程序原生 Notification 组件（visible 驱动形态）
 *
 * 【契约】props 与各端对齐：visible / type / title / message / duration /
 * position / show-close / z-index；事件 close / click。
 * 显隐受控：组件本身不持有 visible，关闭按钮 / 自动关闭到点 / 点击卡片
 * 只发事件，由外层决定是否真正隐藏（与 alert / dialog 同款受控口径）。
 *
 * 【平台差异登记】
 * - 本批只做 visible 驱动的通知组件（不做挂载点服务、不扩
 *   LH_ALIPAY_HOSTS、不写 src/message 形态的 store / host）。
 * - 单卡模式（默认，stack prop 空数组）：渲染一条卡片，契约与事件 detail
 *   形态保持 { reason } / {} 不变。
 * - 堆叠队列模式（stack prop 非空数组）：同一容器渲染多条卡片，偏移走
 *   测量链——首屏按 LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT 等高估算渲染，
 *   attached / ready / observer（visible / stack / position 等变化）后用
 *   createSelectorQuery().selectAllBoundingClientRect('.lh-notification__item')
 *   批量测真实卡高喂 logic 层 resolveNotificationStackOffsets（share
 *   computeStackOffsets 真源）再 setData 校正；测量失败 / 长度不匹配 /
 *   非有限卡高保持估算偏移（logic 层兜底分支，单测直测）。堆叠卡片的
 *   绝对定位 + translateY 偏移铺开方式以支付宝开发者工具实测为准
 *   （R3 风险登记同源）。stack 模式下 close / click 事件 detail 附加
 *   index（卡片下标），外层据此增删队列条目。
 * - 自动关闭：visible 变为 true 且 duration > 0 时启动 setTimeout，
 *   到点发 close（duration=0 不自动关，与 message 服务语义一致）；
 *   visible 变 false / 组件销毁时清理 timer，防 detached 后回射事件。
 *   stack 模式不逐条自动关（受控口径：外层监听 close(index) 自行裁剪）。
 * - 位置容器 fixed 四角定位（share isTopPosition / isRightPosition 决定
 *   贴边方向）。
 * - 无障碍角色（alert / status）支付宝朗读支持度以真机实测为准，值仍按
 *   share 契约计算并挂 aria-role 属性。
 * - 渲染数据全部为可序列化 plain 结构（字符串 / 布尔 / 数字）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_NOTIFICATION_DEFAULTS,
  buildStackCards,
  getCardClasses,
  getContainerClasses,
  getContainerStyleText,
  getNotificationIcon,
  getNotificationRoleText,
  isStackMode,
  resolveNotificationStackOffsets,
} from './logic'
import type { LhNotificationProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法与 timer 句柄） */
interface LhNotificationInstance extends AlipayComponentInstance {
  buildViewState(props: LhNotificationProps): Record<string, unknown>
  startTimer(duration: number): void
  clearTimer(): void
  /** 测量堆叠卡高喂 resolveNotificationStackOffsets（失败回退估算偏移） */
  measureStackHeights(): void
  /** 自动关闭句柄：运行时附加在实例上（setTimeout 不进 data / 不进模板渲染） */
  __notificationTimer: ReturnType<typeof setTimeout> | null
}

export function createLhNotificationOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_NOTIFICATION_DEFAULTS.visible },
      type: { type: String, value: LH_NOTIFICATION_DEFAULTS.type },
      title: { type: String, value: LH_NOTIFICATION_DEFAULTS.title },
      message: { type: String, value: LH_NOTIFICATION_DEFAULTS.message },
      duration: { type: Number, value: LH_NOTIFICATION_DEFAULTS.duration },
      position: { type: String, value: LH_NOTIFICATION_DEFAULTS.position },
      'show-close': { type: Boolean, value: LH_NOTIFICATION_DEFAULTS.showClose },
      'z-index': { type: null, value: LH_NOTIFICATION_DEFAULTS.zIndex },
      stack: { type: Array, value: LH_NOTIFICATION_DEFAULTS.stack },
    },

    data: {
      containerClasses: [] as string[],
      containerStyle: '',
      cardClasses: [] as string[],
      iconName: '',
      role: '',
      stackMode: false,
      stackCards: [] as Array<{
        key: string
        title: string
        message: string
        classes: string
        iconName: string
        role: string
        showClose: boolean
        style: string
      }>,
    },

    observers: {
      'visible, type, title, message, duration, position, show-close, z-index, stack':
        function (this: LhNotificationInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhNotificationProps
          this.setData(this.buildViewState(props))
          // 自动关闭调度（duration=0 不自动关，与 message 服务语义一致）
          if (props.visible && props.duration > 0) {
            this.startTimer(props.duration)
          } else {
            this.clearTimer()
          }
          // 堆叠模式：渲染后批量测卡高校正偏移（单卡模式跳过）
          this.measureStackHeights()
        },
    },

    lifetimes: {
      attached(this: LhNotificationInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhNotificationProps
        this.setData(this.buildViewState(props))
        if (props.visible && props.duration > 0) {
          this.startTimer(props.duration)
        }
        this.measureStackHeights()
      },
      // ready 阶段布局已确定，补测一次兜底 attached 时节点未挂完的场景
      ready(this: LhNotificationInstance) {
        this.measureStackHeights()
      },
      detached(this: LhNotificationInstance) {
        // 组件销毁时清理 timer，防 detached 后回射 close 事件
        this.clearTimer()
      },
    },

    methods: {
      buildViewState(this: LhNotificationInstance, props: LhNotificationProps) {
        // 堆叠模式先按等高估算偏移渲染，测量回写后由 measureStackHeights 校正
        const stackMode = isStackMode(props)
        const stackCards = stackMode
          ? buildStackCards(props, resolveNotificationStackOffsets(null, props.stack.length))
          : []
        return {
          containerClasses: getContainerClasses(props),
          containerStyle: getContainerStyleText(props),
          cardClasses: getCardClasses(props),
          iconName: getNotificationIcon(props),
          role: getNotificationRoleText(props),
          stackMode,
          stackCards,
        }
      },
      /**
       * 批量测堆叠卡片真实高度喂 resolveNotificationStackOffsets（纯函数，
       * share computeStackOffsets 真源），setData 校正偏移样式。
       * 失败 / 长度不匹配时保持估算渲染（兜底分支在 logic 层 resolve 函数）。
       */
      measureStackHeights(this: LhNotificationInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhNotificationProps
        // 单卡模式无堆叠偏移；不可见时容器未渲染，测量无意义
        if (!isStackMode(props) || !props.visible) return
        try {
          const query = this.createSelectorQuery() as {
            selectAll: (selector: string) => {
              boundingClientRect: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query
            .selectAll('.lh-notification__item')
            .boundingClientRect()
            .exec((result) => {
              const rects = result?.[0] as Array<{ height: number }> | undefined
              if (!rects) return
              const heights = rects.map((rect) => rect.height)
              // 长度不匹配 / 非有限卡高由 resolve 兜底为估算偏移（logic 层分支）
              const offsets = resolveNotificationStackOffsets(heights, props.stack.length)
              const stackCards = buildStackCards(props, offsets)
              // 偏移样式无变化（测量值恰等于估算）则不重渲染，避免测量回写抖动
              const prev = (this.data.stackCards as Array<{ style: string }>) ?? []
              const prevKey = prev.map((card) => card.style).join('|')
              const nextKey = stackCards.map((card) => card.style).join('|')
              if (prevKey === nextKey) return
              this.setData({ stackCards })
            })
        } catch {
          // 测量异常：保持估算偏移渲染（logic 层兜底分支已保证偏移确定）
        }
      },
      startTimer(this: LhNotificationInstance, duration: number) {
        this.clearTimer()
        // setTimeout 句柄存实例上（小程序端无 DOM，不落 data——setData 不支持函数）
        this.__notificationTimer = setTimeout(() => {
          this.triggerEvent('close', { reason: 'timeout' })
        }, duration)
      },
      clearTimer(this: LhNotificationInstance) {
        if (this.__notificationTimer) {
          clearTimeout(this.__notificationTimer)
          this.__notificationTimer = null
        }
      },
      onCloseTap(this: LhNotificationInstance, e: AlipayBaseEvent) {
        const detail: Record<string, unknown> = { reason: 'closeClick' }
        // 堆叠模式卡片带 data-index：detail 附加下标供外层裁剪队列；
        // 单卡模式无 data-index（dataset 缺省 → NaN → 不附加），detail 不变
        const index = Number(e.currentTarget?.dataset?.index)
        if (Number.isInteger(index)) detail.index = index
        this.triggerEvent('close', detail)
      },
      onCardTap(this: LhNotificationInstance, e: AlipayBaseEvent) {
        const detail: Record<string, unknown> = {}
        const index = Number(e.currentTarget?.dataset?.index)
        if (Number.isInteger(index)) detail.index = index
        this.triggerEvent('click', detail)
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhNotificationOptions())
}
