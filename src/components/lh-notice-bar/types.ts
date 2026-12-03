/**
 * lh-notice-bar 组件类型（消费 share core/notice-bar 契约）
 *
 * 跑马灯滚动播报：滚动几何（是否溢出、时长换算、无缝循环复制份数、
 * 首播延迟）全部为 share 纯函数，端上以 setData 驱动位移（小程序无
 * CSS animation 的可控重启语义，复播 / 多行轮换由端上定时器编排）。
 */

/** 播报模式：roll 跑马灯；none 静止 */
export type LhNoticeBarMode = 'roll' | 'none'

/** NoticeBar Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhNoticeBarProps {
  /** 播报文案（`\n` 分隔多行时逐条滚动） */
  text?: string
  /** 播报模式（默认 roll） */
  mode?: LhNoticeBarMode
  /** 滚动速率（px/s；默认 60） */
  speed?: number
  /** 首次播放延迟（ms；默认 1000） */
  delay?: number
  /** 右侧关闭按钮 */
  closeable?: boolean
  /** 左侧通告图标名 */
  leftIcon?: string
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * mode / speed / delay / closeable 与 share 的 LH_NOTICE_BAR_DEFAULTS
 * 逐键同值（spec 反向断言）。
 */
export const LH_NOTICE_BAR_DEFAULTS: Required<
  Pick<LhNoticeBarProps, 'mode' | 'speed' | 'delay' | 'closeable'>
> &
  Pick<LhNoticeBarProps, 'text' | 'leftIcon'> = {
  text: '',
  mode: 'roll',
  speed: 60,
  delay: 1000,
  closeable: false,
  leftIcon: '',
}
