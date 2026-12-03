/**
 * lh-countdown 契约测试（批次 3 打样）
 *
 * 覆盖：logic 层视图状态（类名 / 片段 / 各令牌本位值 / 可达名称 / 段标记）、
 * properties 默认值、墙钟差值换算真源（share core）。ticker 联动依赖
 * Component 运行时，属 runtime 验证范围。
 */
import { describe, expect, it } from 'vitest'
import {
  buildCountdownViewState,
  isCountdownToken,
} from '../../src/components/lh-countdown/logic'
import { LH_COUNTDOWN_DEFAULTS } from '../../src/components/lh-countdown/types'
import { createLhCountdownOptions } from '../../src/components/lh-countdown/lh-countdown'
import { computeRemaining, formatCountdown } from '../../src/components/lh-countdown/logic'

describe('lh-countdown logic', () => {
  it('properties 默认值契约（format / autoStart / millisecond / disabled）', () => {
    expect(LH_COUNTDOWN_DEFAULTS.format).toBe('HH:mm:ss')
    expect(LH_COUNTDOWN_DEFAULTS.autoStart).toBe(true)
    expect(LH_COUNTDOWN_DEFAULTS.millisecond).toBe(false)
    expect(LH_COUNTDOWN_DEFAULTS.disabled).toBe(false)
  })

  it('工厂导出与 options 形态（registry 之外的组件级断言）', () => {
    const options = createLhCountdownOptions()
    expect(options.properties).toHaveProperty('model-value')
    expect(options.properties).toHaveProperty('auto-start')
    expect(options.methods).toBeDefined()
  })

  it('视图状态：类名 / 令牌段与字面量段交替 / tokenFlags 对位', () => {
    const props = { ...LH_COUNTDOWN_DEFAULTS, format: 'HH:mm:ss' }
    const view = buildCountdownViewState(props, 3_665_000) as Record<string, unknown>
    expect(view.classes).toEqual(['lh-countdown'])
    expect(view.segments).toEqual(['HH', ':', 'mm', ':', 'ss'])
    expect(view.tokenFlags).toEqual([true, false, true, false, true])
    expect((view.values as Record<string, string>).HH).toBe('01')
    expect((view.values as Record<string, string>).ss).toBe('05')
    expect(view.ariaLabel).toBeTruthy()
  })

  it('视图状态：无 DD 时 HH 承载总小时数；DD 天 + 毫秒段', () => {
    const plain = buildCountdownViewState(
      { ...LH_COUNTDOWN_DEFAULTS, format: 'HH:mm:ss' },
      50 * 3_600_000 + 30_000,
    ) as Record<string, Record<string, string>>
    expect(plain.values.HH).toBe('50')

    const withDays = buildCountdownViewState(
      { ...LH_COUNTDOWN_DEFAULTS, format: 'DD天HH:mm:ss.S' },
      86_401_500,
    ) as Record<string, unknown>
    expect(withDays.values).toMatchObject({ DD: '01', S: '500' })
    expect(withDays.tokenFlags).toEqual([true, false, true, false, true, false, true, false, true])
  })

  it('disabled 灰化类', () => {
    const view = buildCountdownViewState(
      { ...LH_COUNTDOWN_DEFAULTS, disabled: true },
      1_000,
    ) as Record<string, string[]>
    expect(view.classes).toContain('lh-countdown--disabled')
  })

  it('isCountdownToken 判定与 share 真源一致性', () => {
    expect(isCountdownToken('DD')).toBe(true)
    expect(isCountdownToken('mm')).toBe(true)
    expect(isCountdownToken(':')).toBe(false)
    // share 真源的格式化输出与本层分位值同源（各端零漂移口径）
    expect(formatCountdown(3_665_000, 'HH:mm:ss')).toBe('01:01:05')
    expect(computeRemaining(10_000, 20_000)).toBe(0)
  })
})
