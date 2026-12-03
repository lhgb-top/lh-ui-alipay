/**
 * lh-notification 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Notification props 对齐：visible / type / title / message /
 * duration / position / show-close / z-index；事件 close / click。
 * share 的 getNotificationClassNames（卡片类名）、getNotificationIconName
 * （语义图标名）、getNotificationRole / getNotificationAria（live region
 * 角色）、isTopPosition / isRightPosition（四角定位）、
 * LH_NOTIFICATION_DURATION_DEFAULT（默认自动关闭时长）是真源。
 *
 * 【端内差异 / 平台简化登记】
 * - 本批只做 visible 驱动的单条通知组件（不做挂载点服务、不扩
 *   LH_ALIPAY_HOSTS）：显隐由外层 visible 控制，自动关闭 duration 在组件
 *   内 setTimeout（duration=0 不自动关，与 message 服务语义一致），到点
 *   只发 close 事件，是否真正隐藏由外层决定（同 alert / dialog 受控口径）。
 * - 堆叠两形态（2026-11-05 增强登记）：
 *   ① 单卡模式（默认，stack prop 缺省为空数组）：契约与原实现零变化，
 *      堆叠仍由外层渲染多个 lh-notification 实例承担；
 *   ② 堆叠队列模式（stack prop 传非空数组）：同一容器内渲染多条卡片，
 *      卡片绝对定位 + share computeStackOffsets 计算的偏移（translateY，
 *      贴顶正向 / 贴底反向）逐条铺开。偏移来源走测量链：首屏按
 *      LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT 等高估算渲染，attached /
 *      ready / observer（visible / stack / position 等变化）后用
 *      createSelectorQuery().selectAllBoundingClientRect('.lh-notification__item')
 *      批量测真实卡高喂 resolveNotificationStackOffsets（share
 *      computeStackOffsets 真源）再 setData 校正；测量失败 / 长度不匹配 /
 *      非有限卡高回退等高估算偏移（resolveNotificationStackOffsets 兜底
 *      分支，单测直测）。定位以支付宝开发者工具实测为准（R3 同源风险）。
 *   stack 模式下 close / click 事件 detail 附加 index（卡片下标），单卡
 *   模式 detail 形态保持 { reason } / {} 不变。
 * - share 的服务层按位置分组能力（groupNotificationsByPosition）端上
 *   仍不落地（堆叠队列由外层把同位置的多条传入同一实例的 stack prop）。
 * - 无障碍属性：role 来自 share getNotificationRole（warning/danger →
 *   alert，info/success → status），支付宝朗读支持度以真机实测为准，
 *   值仍按 share 契约计算并挂 aria-role 属性。
 * - 位置容器为 fixed 定位的结构性元素（share 的 .lh-notification 是
 *   队列容器类，端上单条容器直接复用该类 + --{{position}} 修饰）。
 *
 * 【setData 约束】渲染数据全部为可序列化 plain 结构（字符串 / 布尔）。
 */
import {
  LH_NOTIFICATION_DURATION_DEFAULT,
  LH_NOTIFICATION_GAP_DEFAULT,
  computeStackOffsets,
  getNotificationClassNames,
  getNotificationIconName,
  getNotificationRole,
  isRightPosition,
  isTopPosition,
} from '@lh-ui/share/lib/core/notification/logic'
import type {
  LhNotificationPosition,
  LhNotificationType,
} from '@lh-ui/share/lib/core/notification/types'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 堆叠队列项（stack prop 的数据驱动形态，缺省字段回退 props 同名值） */
export interface LhNotificationStackItem {
  /** 语义类型（缺省回退 props.type） */
  type?: LhNotificationType
  /** 标题（缺省回退 props.title） */
  title?: string
  /** 内容文案（缺省回退 props.message） */
  message?: string
  /** 是否显示关闭按钮（缺省回退 props.showClose） */
  showClose?: boolean
}

/** 通知组件的属性 */
export interface LhNotificationProps {
  /** 是否显示（受控） */
  visible: boolean
  /** 语义类型（share LhNotificationType） */
  type: LhNotificationType
  /** 标题 */
  title: string
  /** 内容文案（share 队列形态用 content 字段，端上 props 与各端一致用 message） */
  message: string
  /** 自动关闭毫秒数（0 不自动关，share LH_NOTIFICATION_DURATION_DEFAULT 默认 4500） */
  duration: number
  /** 弹出位置（四角） */
  position: LhNotificationPosition
  /** 是否显示关闭按钮 */
  showClose: boolean
  /** 层级 */
  zIndex: number | undefined
  /**
   * 堆叠队列（stack prop）：非空数组进入堆叠队列模式，同一容器渲染多条
   * 卡片（偏移走 share computeStackOffsets 测量链，见头注释）；空数组 /
   * 未传为单卡模式（默认，契约零变化）
   */
  stack: LhNotificationStackItem[]
}

/** 默认值与 share / plus 契约对齐（duration 走 share 常量真源） */
export const LH_NOTIFICATION_DEFAULTS: LhNotificationProps = {
  visible: false,
  type: 'info',
  title: '',
  message: '',
  duration: LH_NOTIFICATION_DURATION_DEFAULT,
  position: 'top-right',
  showClose: true,
  zIndex: undefined,
  stack: [] as LhNotificationStackItem[],
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhNotificationProps): number {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 位置容器 class 列表（share 的 .lh-notification + --{{position}} 修饰） */
export function getContainerClasses(props: LhNotificationProps): string[] {
  const classes = ['lh-notification', `lh-notification--${props.position}`]
  return classes
}

/** 卡片 class 列表（share getNotificationClassNames 真源：语义 + closable） */
export function getCardClasses(props: LhNotificationProps): string[] {
  return getNotificationClassNames({
    type: props.type,
    showClose: props.showClose,
    clickable: false,
  })
}

/** 语义图标名（share getNotificationIconName 真源，消费 LhIcon 图标集） */
export function getNotificationIcon(props: LhNotificationProps): string {
  return getNotificationIconName(props.type)
}

/** live region 角色（share getNotificationRole：warning/danger → alert） */
export function getNotificationRoleText(props: LhNotificationProps): string {
  return getNotificationRole(props.type)
}

/**
 * 位置容器内联样式（fixed 四角定位）。
 *
 * 贴边方向由 share isTopPosition / isRightPosition 决定（真源），端上拼
 * 成 fixed 定位字符串：贴边侧给 16px 偏移，对侧不设值交由宽度自然撑开。
 */
export function getContainerStyleText(props: LhNotificationProps): string {
  const style: Record<string, string> = {
    position: 'fixed',
    zIndex: String(resolveZIndex(props)),
  }
  if (isTopPosition(props.position)) {
    style.top = '16px'
  } else {
    style.bottom = '16px'
  }
  if (isRightPosition(props.position)) {
    style.right = '16px'
  } else {
    style.left = '16px'
  }
  return styleToString(style)
}

/* ------------------------------------------------------------------ *
 * 堆叠队列模式（stack prop 开启，share computeStackOffsets 的端侧通路）
 * ------------------------------------------------------------------ */

/**
 * 堆叠卡片行高估算值（px）。
 * 测量回退值：以「padding 28px + 标题行 + 单行内容」口径估算单卡高度，
 * 仅在 SelectorQuery 测量失败 / 结果不合法时作为偏移基准（测量通路见
 * resolveNotificationStackOffsets 注释）。
 */
export const LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT = 64

/** 堆叠队列模式开关：stack prop 传非空数组即开启（默认空数组 = 单卡模式） */
export function isStackMode(props: LhNotificationProps): boolean {
  return Array.isArray(props.stack) && props.stack.length > 0
}

/**
 * 校验 SelectorQuery 批量测量的卡高数组是否可喂纯函数：
 * 长度必须与队列条数一致（selectAll 顺序与卡片渲染序一致），每项为
 * 有限正数（节点未渲染 / 老基础库会回 null / undefined / 0）。
 */
export function isValidNotificationHeights(
  measuredHeights: unknown,
  itemCount: number,
): measuredHeights is number[] {
  if (!Array.isArray(measuredHeights) || measuredHeights.length !== itemCount) return false
  return measuredHeights.every(
    (height) => typeof height === 'number' && Number.isFinite(height) && height > 0,
  )
}

/**
 * 等高估算的卡高数组（测量回退分支专用，单测可直测）：
 * 每条按 LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT 估算，喂 share
 * computeStackOffsets 得到等间距偏移。
 */
export function buildEstimatedNotificationHeights(itemCount: number): number[] {
  const heights: number[] = []
  for (let i = 0; i < itemCount; i++) heights.push(LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT)
  return heights
}

/**
 * 堆叠偏移（测量优先、估算兜底，share computeStackOffsets 真源）：
 * - measuredHeights 合法（长度一致 + 全为有限正数）时按真实卡高累加；
 * - 否则回退 buildEstimatedNotificationHeights 等高估算，保证任何测量
 *   异常下每条卡片仍有确定偏移（贴边首条恒 0，后续依次累加高度 + 间距）。
 * @param gap 间距 px，走 share LH_NOTIFICATION_GAP_DEFAULT（默认 16）
 */
export function resolveNotificationStackOffsets(
  measuredHeights: number[] | null | undefined,
  itemCount: number,
  gap: number = LH_NOTIFICATION_GAP_DEFAULT,
): number[] {
  if (itemCount <= 0) return []
  if (isValidNotificationHeights(measuredHeights, itemCount)) {
    return computeStackOffsets(measuredHeights, gap)
  }
  return computeStackOffsets(buildEstimatedNotificationHeights(itemCount), gap)
}

/**
 * 单条堆叠卡片的内联样式：容器（fixed 四角）内的绝对定位锚 +
 * translateY 偏移。贴顶位置向下铺（translateY(+offset)），贴底位置向上
 * 铺（translateY(-offset)），贴边方向判定走 share isTopPosition 真源；
 * 偏移为 0（贴边首条）不写 transform，保持样式串最短。
 */
export function getStackItemStyleText(
  offset: number,
  position: LhNotificationPosition,
): string {
  const safeOffset = Number.isFinite(offset) ? offset : 0
  const style: Record<string, string> = { position: 'absolute', left: '0', right: '0' }
  if (isTopPosition(position)) {
    style.top = '0'
    if (safeOffset !== 0) style.transform = `translateY(${safeOffset}px)`
  } else {
    style.bottom = '0'
    if (safeOffset !== 0) style.transform = `translateY(${-safeOffset}px)`
  }
  return styleToString(style)
}

/**
 * 堆叠队列渲染项（直接喂 setData）：
 * 每条含 key / 标题 / 内容 / 类名 / 图标 / 角色 / 关闭按钮 / 内联样式
 * （绝对定位锚 + translateY 偏移），模板零计算渲染。
 * 缺省字段回退 props 同名值（type / title / message / showClose）。
 * @param offsets resolveNotificationStackOffsets 的产出（测量值或估算值）
 */
export function buildStackCards(
  props: LhNotificationProps,
  offsets: number[],
): Array<{
  key: string
  title: string
  message: string
  classes: string
  iconName: string
  role: string
  showClose: boolean
  style: string
}> {
  return props.stack.map((item, index) => {
    const type = item.type ?? props.type
    const showClose = item.showClose ?? props.showClose
    return {
      key: String(index),
      title: item.title ?? props.title,
      message: item.message ?? props.message,
      classes: getNotificationClassNames({ type, showClose, clickable: false }).join(' '),
      iconName: getNotificationIconName(type),
      role: getNotificationRole(type),
      showClose,
      style: getStackItemStyleText(offsets[index] ?? 0, props.position),
    }
  })
}
