/**
 * lh-statistic 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp / wxapp 的 Statistic props 对齐：title / value /
 * precision / separator / prefix / suffix。share 的 formatStatisticValue 是
 * 数值格式化真源（精度净化 + 千位分隔 + 超大数字符串路径，不丢精度）。
 *
 * 【端内差异】uniapp 的 aria-live="polite"（值变化播报）在小程序 view 上
 * 支持度未实测确认，本端不写该属性，仅保留语义结构。
 * toFixed / 千分位拼接都在 logic 层预计算为字符串（AXML 模板做不了，
 * 见 AGENTS 五「可渲染数据预计算」）。
 */
import { formatStatisticValue, getStatisticClassNames } from '@lh-ui/share/lib/core/statistic/logic'
import type { LhStatisticState } from '@lh-ui/share/lib/core/statistic/types'

/** statistic 组件的属性 */
export interface LhStatisticProps {
  /** 标题（数值上方一行） */
  title: string
  /** 统计数值（number 或纯数字字符串，字符串可承载超大数） */
  value: string | number
  /** 数值精度（小数位数，经 share safePrecision 净化到 [0, 100]） */
  precision: number
  /** 千位分隔符，空串表示不分组 */
  separator: string
  /** 前缀（如货币符号 ¥） */
  prefix: string
  /** 后缀（如单位 万） */
  suffix: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_STATISTIC_DEFAULTS: LhStatisticProps = {
  title: '',
  value: 0,
  precision: 0,
  separator: ',',
  prefix: '',
  suffix: '',
}

/** 数值展示文案（share 格式化真源） */
export function getStatisticDisplayValue(
  props: LhStatisticProps,
): string {
  return formatStatisticValue(props.value, {
    precision: props.precision,
    separator: props.separator,
  } as Pick<LhStatisticState, 'precision' | 'separator'>)
}

/** 计算 class 列表（statistic 无修饰类，参数仅为 API 形态对齐） */
export function getStatisticClasses(_props: LhStatisticProps): string[] {
  return getStatisticClassNames()
}
