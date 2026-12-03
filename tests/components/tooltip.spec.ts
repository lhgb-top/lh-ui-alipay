/**
 * lh-tooltip 逻辑层单测（share core tooltip 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TOOLTIP_DEFAULTS,
  getNextTooltipVisible,
  getTooltipClasses,
  getTooltipClassesFor,
  getTooltipPopperRole,
  getTooltipStyleText,
  getTooltipTriggerAriaFields,
  resolveTooltipPosition,
} from '../../src/components/lh-tooltip/logic'
import type { LhTooltipProps } from '../../src/components/lh-tooltip/logic'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhTooltipProps = { ...LH_TOOLTIP_DEFAULTS }

/** 测试用 rect（right / bottom 由 left/top 推导，与 SelectorQuery 归一逻辑一致） */
function rect(left: number, top: number, width: number, height: number): LhDOMRectLike {
  return { left, top, width, height, right: left + width, bottom: top + height }
}

describe('lh-tooltip logic', () => {
  it('默认值与 LH_TOOLTIP_DEFAULTS 一致', () => {
    expect(LH_TOOLTIP_DEFAULTS.visible).toBe(false)
    expect(LH_TOOLTIP_DEFAULTS.content).toBe('')
    expect(LH_TOOLTIP_DEFAULTS.placement).toBe('top')
    expect(LH_TOOLTIP_DEFAULTS.effect).toBe('dark')
    expect(LH_TOOLTIP_DEFAULTS.trigger).toBe('click')
    expect(LH_TOOLTIP_DEFAULTS.disabled).toBe(false)
  })

  it('浮层类名挂 effect 与方位修饰（share getPopperClassNames 真源）', () => {
    expect(getTooltipClasses({ ...base })).toContain('lh-tooltip__popper--dark')
    expect(getTooltipClasses({ ...base, effect: 'light' })).toContain('lh-tooltip__popper--light')
    expect(getTooltipClasses({ ...base })[0]).toBe('lh-tooltip__popper')
    expect(getTooltipClasses({ ...base, placement: 'bottom' })).toContain('lh-tooltip__popper--bottom')
    expect(getTooltipClasses({ ...base, placement: 'right-end' })).toContain('lh-tooltip__popper--right-end')
  })

  it('placement 枚举全覆盖（12 种方位）', () => {
    const placements = [
      'top', 'top-start', 'top-end',
      'bottom', 'bottom-start', 'bottom-end',
      'left', 'left-start', 'left-end',
      'right', 'right-start', 'right-end',
    ] as const
    placements.forEach((placement) => {
      expect(getTooltipClasses({ ...base, placement })).toContain(`lh-tooltip__popper--${placement}`)
    })
  })

  it('maxWidth 映射（share getPopperStyle 真源）：数字补 px，未传不输出', () => {
    expect(getTooltipStyleText({ ...base, maxWidth: 200 })).toContain('max-width: 200px;')
    expect(getTooltipStyleText({ ...base, maxWidth: '80vw' })).toContain('max-width: 80vw;')
    expect(getTooltipStyleText({ ...base })).not.toContain('max-width:')
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getTooltipStyleText({ ...base })).toContain('z-index: 2088;')
      expect(getTooltipStyleText({ ...base, zIndex: 100 })).toContain('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('受控切换：disabled 时不响应', () => {
    expect(getNextTooltipVisible({ ...base, visible: false })).toBe(true)
    expect(getNextTooltipVisible({ ...base, visible: true })).toBe(false)
    expect(getNextTooltipVisible({ ...base, disabled: true })).toBeUndefined()
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 字符串数组，无函数 / 无 Date）', () => {
    const classes = getTooltipClasses({ ...base })
    expect(classes.every((c) => typeof c === 'string')).toBe(true)
    expect(typeof getTooltipStyleText({ ...base })).toBe('string')
  })

  it('resolveTooltipPosition：触发器 rect + 视口 → position:fixed + left/top（share popper 纯数学）', () => {
    // 视口 375x600；浮层 200x64；placement top：300 - 64 - 8 = 228；交叉轴居中 100 + (120-200)/2 = 60
    const result = resolveTooltipPosition(
      { ...base },
      { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top')
    expect(result?.style).toContain('position: fixed;')
    expect(result?.style).toContain('left: 60px;')
    expect(result?.style).toContain('top: 228px;')
    expect(result?.style).toContain('--lh-arrow-offset: 100px;')
  })

  it('resolveTooltipPosition：主轴越界 flip（bottom 放不下翻 top），class 方位随之覆盖', () => {
    // 触发器贴视口底部：bottom 放不下（540+40+8+64=652 > 592），top 放得下（540-8-64=468 ≥ 8）
    const result = resolveTooltipPosition(
      { ...base, placement: 'bottom' },
      { triggerRect: rect(100, 540, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top')
    expect(result?.style).toContain('top: 468px;')
    expect(result?.style).toContain('left: 60px;')
    // flip 后的实际方位驱动预设类名覆盖（箭头朝向切换）
    expect(getTooltipClassesFor({ ...base, placement: 'bottom' }, 'top')).toContain('lh-tooltip__popper--top')
    expect(getTooltipClassesFor({ ...base, placement: 'bottom' }, 'top')).not.toContain('lh-tooltip__popper--bottom')
  })

  it('resolveTooltipPosition：浮层 rect 缺省按 0 尺寸估计，主轴贴边距离仍正确', () => {
    // 首次测量浮层未渲染：top 主轴贴边 = 300 - 0 - 8 = 292
    const result = resolveTooltipPosition(
      { ...base },
      { triggerRect: rect(100, 300, 120, 40), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top')
    expect(result?.style).toContain('top: 292px;')
  })

  it('resolveTooltipPosition：无效测量返回 undefined（ts 层回退 CSS 预设定位）', () => {
    // 触发器零尺寸 / 非有限字段 / 视口缺失 → undefined
    expect(
      resolveTooltipPosition(
        { ...base },
        { triggerRect: rect(100, 300, 0, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
      ),
    ).toBeUndefined()
    expect(
      resolveTooltipPosition(
        { ...base },
        {
          triggerRect: rect(Number.NaN, 300, 120, 40),
          popperRect: rect(0, 0, 200, 64),
          viewport: { width: 375, height: 600 },
        },
      ),
    ).toBeUndefined()
    expect(
      resolveTooltipPosition(
        { ...base },
        { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 0, height: 0 } },
      ),
    ).toBeUndefined()
  })

  it('resolveTooltipPosition：输出继承 maxWidth 与 z-index 兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      const result = resolveTooltipPosition(
        { ...base, maxWidth: 200 },
        { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
      )
      expect(result?.style).toContain('max-width: 200px;')
      expect(result?.style).toContain('z-index: 2088;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
    const explicit = resolveTooltipPosition(
      { ...base, zIndex: 100 },
      { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
    )
    expect(explicit?.style).toContain('z-index: 100;')
  })

  it('aria 来自 share getTooltipTriggerAria / PopperAria（显隐联动，避免引用失效元素）', () => {
    // 触发器：仅 visible 时输出 aria-describedby（浮层 a:if 按需渲染的端上登记）
    expect(getTooltipTriggerAriaFields({ ...base, visible: false }).describedby).toBe('')
    expect(getTooltipTriggerAriaFields({ ...base, visible: true }).describedby).toBe(
      'lh-tooltip-popper',
    )
    // 浮层：role=tooltip（share getTooltipPopperAria 真源）
    expect(getTooltipPopperRole()).toBe('tooltip')
  })
})
