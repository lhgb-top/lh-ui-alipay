/**
 * lh-button 组件逻辑层单测
 *
 * 不唤起小程序运行时：只测 logic.ts 纯函数（类名计算对齐 share core 契约）。
 */
import { describe, expect, it } from 'vitest'
import { getButtonClasses } from '../src/components/lh-button/logic'
import { getLhConfig, setLhConfig } from '../src/config-provider/config'

describe('lh-button logic', () => {
  it('默认形态：lh-button + default + medium', () => {
    const classes = getButtonClasses({
      type: 'default',
      size: undefined,
      plain: false,
      block: false,
      round: false,
      circle: false,
      loading: false,
      disabled: false,
    })
    expect(classes).toContain('lh-button')
    expect(classes).toContain('lh-button--default')
    expect(classes).toContain('lh-button--medium')
  })

  it('type / size 修饰齐全', () => {
    const classes = getButtonClasses({
      type: 'primary',
      size: 'small',
      plain: false,
      block: false,
      round: false,
      circle: false,
      loading: false,
      disabled: false,
    })
    expect(classes).toContain('lh-button--primary')
    expect(classes).toContain('lh-button--small')
  })

  it('布尔修饰随开关出现', () => {
    const off = getButtonClasses({
      type: 'primary',
      size: undefined,
      plain: false,
      block: false,
      round: false,
      circle: false,
      loading: false,
      disabled: false,
    })
    const on = getButtonClasses({
      type: 'primary',
      size: undefined,
      plain: true,
      block: true,
      round: true,
      circle: true,
      loading: true,
      disabled: true,
    })
    for (const modifier of ['--plain', '--block', '--round', '--circle', '--loading', '--disabled']) {
      expect(off.some((c) => c.endsWith(modifier))).toBe(false)
      expect(on.some((c) => c.endsWith(modifier))).toBe(true)
    }
  })

  it('全局尺寸兜底（ConfigProvider 单例）', () => {
    const before = getLhConfig().size
    setLhConfig({ size: 'large' })
    const classes = getButtonClasses({
      type: 'primary',
      size: undefined,
      plain: false,
      block: false,
      round: false,
      circle: false,
      loading: false,
      disabled: false,
    })
    expect(classes).toContain('lh-button--large')
    setLhConfig({ size: before })
  })
})
