/**
 * lh-countdown 组件类型（消费 share core/countdown 的时钟换算语义）
 */

/** 倒计时 Props（与 plus / uniapp / wxapp 同构） */
export interface LhCountdownProps {
  /** 剩余毫秒（受控直显：传入后组件不自驱动，由外部负责推进与结束回调） */
  modelValue: number
  /** 非受控总时长 ms（挂载后 autoStart 自走） */
  time: number
  /** 格式化串（令牌 DD/HH/mm/ss/S） */
  format: string
  /** 非受控模式挂载后是否自动开始 */
  autoStart: boolean
  /** 逐帧刷新（毫秒位显示时建议开启） */
  millisecond: boolean
  /** 禁用（灰化并暂停计时） */
  disabled: boolean
  /** 无障碍名称（未传时取格式化文案） */
  ariaLabel: string
}

export const LH_COUNTDOWN_DEFAULTS: LhCountdownProps = {
  modelValue: undefined as unknown as number,
  time: undefined as unknown as number,
  format: 'HH:mm:ss',
  autoStart: true,
  millisecond: false,
  disabled: false,
  ariaLabel: '',
}
