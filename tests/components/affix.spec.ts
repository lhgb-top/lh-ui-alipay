/**
 * lh-affix 逻辑层单测（share core affix 契约的端侧包装）
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_AFFIX_DEFAULTS,
  deriveAffixRect,
  getAffixClasses,
  getAffixContentStyle,
  getAffixPlaceholderStyle,
  isAffixStickyMode,
  shouldAffixBeFixed,
} from '../../src/components/lh-affix/logic'
import type { LhAffixMeasurement, LhAffixProps } from '../../src/components/lh-affix/logic'

const base: LhAffixProps = { ...LH_AFFIX_DEFAULTS }

const measurement = (overrides: Partial<LhAffixMeasurement> = {}): LhAffixMeasurement => ({
  top: 200,
  height: 50,
  scrollTop: 0,
  ...overrides,
})

describe('lh-affix logic', () => {
  it('默认值与 LH_AFFIX_DEFAULTS 一致', () => {
    expect(LH_AFFIX_DEFAULTS.offsetTop).toBe(0)
    expect(LH_AFFIX_DEFAULTS.offsetBottom).toBe(0)
    expect(LH_AFFIX_DEFAULTS.disabled).toBe(false)
    expect(LH_AFFIX_DEFAULTS.scrollTop).toBe(0)
  })

  it('模式判定：offset-bottom <= 0 走 CSS sticky，> 0 走 JS 精确路径', () => {
    expect(isAffixStickyMode({ ...base, offsetBottom: 0 })).toBe(true)
    expect(isAffixStickyMode({ ...base, offsetBottom: -10 })).toBe(true)
    expect(isAffixStickyMode({ ...base, offsetBottom: 50 })).toBe(false)
  })

  it('sticky 内联 style 直接映射 offset-top（无 JS 测量路径，fixed 参数被忽略）', () => {
    const sticky: LhAffixProps = { ...base, offsetTop: 80 }
    expect(getAffixContentStyle(sticky, false)).toBe('position: sticky; top: 80px;')
    expect(getAffixContentStyle(sticky, true)).toBe('position: sticky; top: 80px;')
    expect(getAffixContentStyle({ ...base, offsetTop: 0 }, false)).toBe('position: sticky; top: 0px;')
    // threshold=0 与默认 offset-top 一致：纯 CSS 吸顶从视口顶开始
    expect(isAffixStickyMode({ ...base, offsetTop: 0 })).toBe(true)
  })

  it('精确模式：未固定空串，固定后 share getAffixFixedStyle 的 bottom 定位', () => {
    const precise: LhAffixProps = { ...base, offsetBottom: 50 }
    expect(getAffixContentStyle(precise, false)).toBe('')
    expect(getAffixContentStyle(precise, true)).toBe('position: fixed; bottom: 50px; top: auto;')
  })

  it('disabled：内容回文档流（style 空），即使 rect 越界也不固定', () => {
    expect(getAffixContentStyle({ ...base, offsetTop: 80, disabled: true }, false)).toBe('')
    expect(getAffixContentStyle({ ...base, offsetBottom: 50, disabled: true }, true)).toBe('')
    expect(
      shouldAffixBeFixed(
        { ...base, offsetTop: 0, disabled: true },
        { top: -100, bottom: -50 },
        800,
      ),
    ).toBe(false)
    expect(
      shouldAffixBeFixed(
        { ...base, offsetBottom: 50, disabled: true },
        { top: 0, bottom: 900 },
        800,
      ),
    ).toBe(false)
  })

  it('固定态判定 top 分支（offset-bottom 未设）：rect.top < offsetTop 严格小于', () => {
    expect(shouldAffixBeFixed({ ...base, offsetTop: 100 }, { top: 99, bottom: 149 }, 800)).toBe(true)
    expect(shouldAffixBeFixed({ ...base, offsetTop: 100 }, { top: 100, bottom: 150 }, 800)).toBe(false)
    expect(shouldAffixBeFixed({ ...base, offsetTop: 100 }, { top: 101, bottom: 151 }, 800)).toBe(false)
    // threshold=0：元素顶边刚出视口顶即固定，顶边恰好 0 不固定（严格小于）
    expect(shouldAffixBeFixed({ ...base, offsetTop: 0 }, { top: -1, bottom: 49 }, 800)).toBe(true)
    expect(shouldAffixBeFixed({ ...base, offsetTop: 0 }, { top: 0, bottom: 50 }, 800)).toBe(false)
  })

  it('固定态判定 bottom 分支（offset-bottom > 0 时优先于 top）：rect.bottom > 视口高 - offsetBottom', () => {
    expect(shouldAffixBeFixed({ ...base, offsetBottom: 50 }, { top: 0, bottom: 751 }, 800)).toBe(true)
    expect(shouldAffixBeFixed({ ...base, offsetBottom: 50 }, { top: 0, bottom: 750 }, 800)).toBe(false)
    // offset-bottom 生效时 offset-top 不参与判定
    expect(
      shouldAffixBeFixed({ ...base, offsetTop: 100, offsetBottom: 50 }, { top: 0, bottom: 751 }, 800),
    ).toBe(true)
    expect(
      shouldAffixBeFixed({ ...base, offsetTop: 100, offsetBottom: 50 }, { top: 0, bottom: 750 }, 800),
    ).toBe(false)
  })

  it('越界：offset-bottom 大于视口高度时阈值反转为负，元素在视口内即判定固定', () => {
    // viewportHeight - offsetBottom = 500 - 600 = -100 < 0，rect.bottom > -100 恒真
    expect(shouldAffixBeFixed({ ...base, offsetBottom: 600 }, { top: 0, bottom: 50 }, 500)).toBe(true)
    // 容器（视口）比 offset-bottom 矮时属于使用方配置越界，纯函数行为如上登记
  })

  it('deriveAffixRect：基准 + scrollTop 差值推导（null 基准回退 0）', () => {
    expect(deriveAffixRect(measurement(), 0)).toEqual({ top: 200, bottom: 250 })
    expect(deriveAffixRect(measurement(), 100)).toEqual({ top: 100, bottom: 150 })
    // 滚过基准顶：top 允许为负（元素已出视口）
    expect(deriveAffixRect(measurement(), 300)).toEqual({ top: -100, bottom: -50 })
    // 基准 scrollTop 非零时按差值减算
    expect(deriveAffixRect(measurement({ scrollTop: 50 }), 150)).toEqual({ top: 100, bottom: 150 })
    expect(deriveAffixRect(measurement({ scrollTop: 50 }), 50)).toEqual({ top: 200, bottom: 250 })
    // 未测量：不误判（配合 disabled / 测量守卫，精确路径 ready 前不固定）
    expect(deriveAffixRect(null, 100)).toEqual({ top: 0, bottom: 0 })
    expect(
      shouldAffixBeFixed({ ...base, offsetBottom: 50 }, deriveAffixRect(null, 100), 800),
    ).toBe(false)
  })

  it('类名与占位（share getAffixClassNames 真源；占位用内联 style 禁造 class）', () => {
    expect(getAffixClasses(false)).toEqual(['lh-affix'])
    expect(getAffixClasses(true)).toEqual(['lh-affix', 'lh-affix--fixed'])
    expect(getAffixPlaceholderStyle(50)).toBe('height: 50px;')
    expect(getAffixPlaceholderStyle(0)).toBe('height: 0px;')
  })

  it('logic 层输出全部为 setData 安全的纯数据（字符串 / 数字）', () => {
    const precise: LhAffixProps = { ...base, offsetBottom: 50 }
    expect(typeof getAffixContentStyle(precise, true)).toBe('string')
    expect(getAffixClasses(true).every((c) => typeof c === 'string')).toBe(true)
    expect(typeof getAffixPlaceholderStyle(50)).toBe('string')
  })

  it('logic 层零 DOM 引用（document / window 不得残留——DOM 测量只在组件层）', () => {
    const source = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lh-affix/logic.ts'),
      'utf-8',
    )
    expect(source).not.toMatch(/\bdocument\b/)
    expect(source).not.toMatch(/\bwindow\b/)
  })
})
