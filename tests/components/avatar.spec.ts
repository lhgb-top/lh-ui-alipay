/**
 * lh-avatar 逻辑层单测（share core avatar 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  AVATAR_FIT_TO_MODE,
  LH_AVATAR_DEFAULTS,
  getAvatarClasses,
  getAvatarDisplayText,
  getAvatarMode,
  hasAvatarImage,
} from '../../src/components/lh-avatar/logic'
import type { LhAvatarProps } from '../../src/components/lh-avatar/logic'

const base: LhAvatarProps = { ...LH_AVATAR_DEFAULTS }

describe('lh-avatar logic', () => {
  it('默认值与 LH_AVATAR_DEFAULTS 一致', () => {
    expect(LH_AVATAR_DEFAULTS.src).toBe('')
    expect(LH_AVATAR_DEFAULTS.alt).toBe('')
    expect(LH_AVATAR_DEFAULTS.icon).toBe('')
    expect(LH_AVATAR_DEFAULTS.text).toBe('')
    expect(LH_AVATAR_DEFAULTS.shape).toBe('circle')
    expect(LH_AVATAR_DEFAULTS.size).toBe('')
    expect(LH_AVATAR_DEFAULTS.fit).toBe('cover')
  })

  it('文字头像取首字（码点安全，share getAvatarText 真源）', () => {
    expect(getAvatarDisplayText({ ...base, text: '水墨' })).toBe('水')
    expect(getAvatarDisplayText({ ...base, text: 'Alice' })).toBe('A')
    // emoji 代理对取完整码点（不切坏字节）
    expect(getAvatarDisplayText({ ...base, text: '😀笑脸' })).toBe('😀')
    // 空串与纯空白
    expect(getAvatarDisplayText({ ...base, text: '' })).toBe('')
    expect(getAvatarDisplayText({ ...base, text: '  ' })).toBe('')
    expect(getAvatarDisplayText({ ...base, text: ' 水墨 ' })).toBe('水')
  })

  it('图片源判定（share isImageSource 真源）：空 src 不可用、http / 相对路径 / 扩展名可用', () => {
    expect(hasAvatarImage({ ...base, src: '' })).toBe(false)
    expect(hasAvatarImage({ ...base, src: 'https://a.b/c.png' })).toBe(true)
    expect(hasAvatarImage({ ...base, src: 'http://a.b/c.png' })).toBe(true)
    expect(hasAvatarImage({ ...base, src: './local.png' })).toBe(true)
    expect(hasAvatarImage({ ...base, src: 'data:image/png;base64,AAA' })).toBe(true)
    expect(hasAvatarImage({ ...base, src: 'photo.jpg' })).toBe(true)
    expect(hasAvatarImage({ ...base, src: 'photo.JPG?x=1' })).toBe(true)
    expect(hasAvatarImage({ ...base, src: 'not-an-image' })).toBe(false)
  })

  it('class 挂尺寸与形状修饰（size 优先级：props > 全局配置 > medium）', () => {
    const classes = getAvatarClasses({ ...base, size: 'large', shape: 'square' })
    expect(classes[0]).toBe('lh-avatar')
    expect(classes).toContain('lh-avatar--large')
    expect(classes).toContain('lh-avatar--square')
    // 空尺寸走全局配置兜底 → medium
    expect(getAvatarClasses(base)).toContain('lh-avatar--medium')
    expect(getAvatarClasses({ ...base, size: 'small' })).toContain('lh-avatar--small')
  })

  it('fit → <image> mode 映射（scale-down 偏离取 aspectFit，已登记）', () => {
    expect(AVATAR_FIT_TO_MODE).toEqual({
      fill: 'scaleToFill',
      contain: 'aspectFit',
      cover: 'aspectFill',
      none: 'center',
      'scale-down': 'aspectFit',
    })
    expect(getAvatarMode({ ...base, fit: 'cover' })).toBe('aspectFill')
    expect(getAvatarMode({ ...base, fit: 'fill' })).toBe('scaleToFill')
    expect(getAvatarMode({ ...base, fit: 'none' })).toBe('center')
    expect(getAvatarMode({ ...base, fit: 'scale-down' })).toBe('aspectFit')
    // 未知 fit 回退 aspectFill
    expect(getAvatarMode({ ...base, fit: 'custom' } as never)).toBe('aspectFill')
  })

  it('类名 / mode 输出可直接喂 setData（纯字符串形态）', () => {
    getAvatarClasses({ ...base, size: 'large', shape: 'circle' }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
    expect(typeof getAvatarDisplayText({ ...base, text: '水墨' })).toBe('string')
    expect(typeof getAvatarMode({ ...base })).toBe('string')
  })
})
