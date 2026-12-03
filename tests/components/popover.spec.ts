/**
 * lh-popover 逻辑层单测（share core popover 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_POPOVER_DEFAULTS,
  getPopoverClasses,
  getPopoverPopperAriaFields,
  getPopoverStyleText,
  getPopoverTriggerAriaFields,
  getNextPopoverVisible,
  toPopoverState,
} from '../../src/components/lh-popover/logic'
import type { LhPopoverProps } from '../../src/components/lh-popover/logic'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhPopoverProps = { ...LH_POPOVER_DEFAULTS }

describe('lh-popover logic', () => {
  it('默认值与 LH_POPOVER_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_POPOVER_DEFAULTS.visible).toBe(false)
    expect(LH_POPOVER_DEFAULTS.placement).toBe('top')
    expect(LH_POPOVER_DEFAULTS.trigger).toBe('click')
    expect(LH_POPOVER_DEFAULTS.arrow).toBe(true)
    expect(LH_POPOVER_DEFAULTS.disabled).toBe(false)
    expect(LH_POPOVER_DEFAULTS.showAfter).toBeUndefined()
    expect(LH_POPOVER_DEFAULTS.hideAfter).toBeUndefined()
  })

  it('浮层类名挂方位与箭头修饰（share getPopoverClass 真源）', () => {
    expect(getPopoverClasses({ ...base, placement: 'bottom' })).toContain('lh-popover__popper--bottom')
    expect(getPopoverClasses({ ...base, placement: 'left-start' })).toContain('lh-popover__popper--left-start')
    expect(getPopoverClasses({ ...base })[0]).toBe('lh-popover__popper')
    // arrow 默认 true 出箭头修饰，arrow:false 消失
    expect(getPopoverClasses({ ...base })).toContain('lh-popover__popper--arrow')
    expect(getPopoverClasses({ ...base, arrow: false })).not.toContain('lh-popover__popper--arrow')
    expect(getPopoverClasses({ ...base, popperClass: 'my-pop' })).toContain('my-pop')
  })

  it('宽度样式：数字补 px，字符串原样，未传不输出（share getPopoverWidthStyle 真源）', () => {
    expect(getPopoverStyleText({ ...base, width: 200 })).toContain('width: 200px;')
    expect(getPopoverStyleText({ ...base, width: '60%' })).toContain('width: 60%;')
    expect(getPopoverStyleText({ ...base })).not.toContain('width:')
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getPopoverStyleText({ ...base })).toContain('z-index: 2088;')
      expect(getPopoverStyleText({ ...base, zIndex: 100 })).toContain('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('toPopoverState 保留 share 全部契约字段（placement/trigger/delay 等）', () => {
    const state = toPopoverState({ ...base, showAfter: 100, hideAfter: 50, title: '标题', width: 120 })
    expect(state.placement).toBe('top')
    expect(state.trigger).toBe('click')
    expect(state.showAfter).toBe(100)
    expect(state.hideAfter).toBe(50)
    expect(state.title).toBe('标题')
    expect(state.width).toBe(120)
    expect(state.visible).toBe(false)
    expect(state.disabled).toBe(false)
    expect(state.arrow).toBe(true)
  })

  it('受控切换：disabled 时不响应', () => {
    expect(getNextPopoverVisible({ ...base, visible: false })).toBe(true)
    expect(getNextPopoverVisible({ ...base, visible: true })).toBe(false)
    expect(getNextPopoverVisible({ ...base, disabled: true })).toBeUndefined()
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 字符串数组，无函数）', () => {
    const classes = getPopoverClasses({ ...base })
    expect(classes.every((c) => typeof c === 'string')).toBe(true)
    expect(typeof getPopoverStyleText({ ...base })).toBe('string')
  })

  it('aria 来自 share getPopoverTriggerAria / PopperAria（展开 / 禁用 / 标题联动）', () => {
    // 触发器：展开态 / haspopup / controls / 禁用
    const collapsed = getPopoverTriggerAriaFields({ ...base, visible: false })
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('true')
    expect(collapsed.controls).toBe('lh-popover-popper')
    expect(getPopoverTriggerAriaFields({ ...base, visible: true }).expanded).toBe(true)
    expect(getPopoverTriggerAriaFields({ ...base, disabled: true }).disabled).toBe(true)
    // 浮层：role=dialog + aria-label 携带标题（share 真源 + 端上 labelledby 替代登记）
    const popper = getPopoverPopperAriaFields({ ...base, title: '提示' })
    expect(popper.role).toBe('dialog')
    expect(popper.label).toBe('提示')
    expect(getPopoverPopperAriaFields(base).label).toBe('')
  })
})
