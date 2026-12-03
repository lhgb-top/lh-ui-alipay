/**
 * lh-empty 逻辑层单测（share core empty 契约的端侧包装）
 *
 * 【端内差异】默认插画降级为 iconfont 大图标（不支持 svg），自定义插画
 * 走 image prop。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_EMPTY_DEFAULTS,
  getEmptyClasses,
} from '../../src/components/lh-empty/logic'
import type { LhEmptyProps } from '../../src/components/lh-empty/logic'

const base: LhEmptyProps = { ...LH_EMPTY_DEFAULTS }

describe('lh-empty logic', () => {
  it('默认值与 LH_EMPTY_DEFAULTS 一致', () => {
    expect(LH_EMPTY_DEFAULTS.description).toBe('')
    expect(LH_EMPTY_DEFAULTS.image).toBe('')
  })

  it('默认形态：仅基类（默认 iconfont 插画分支）', () => {
    expect(getEmptyClasses(base)).toEqual(['lh-empty'])
  })

  it('自定义 image 挂 --custom-image（share getEmptyClassNames 真源）', () => {
    expect(getEmptyClasses({ ...base, image: 'https://a.b/x.png' })).toContain(
      'lh-empty--custom-image',
    )
    expect(getEmptyClasses({ ...base, image: 'https://a.b/x.png' })[0]).toBe('lh-empty')
    expect(getEmptyClasses({ ...base, image: '' })).not.toContain('lh-empty--custom-image')
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getEmptyClasses({ ...base, image: 'https://a.b/x.png' }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
