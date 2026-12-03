/**
 * lh-image 逻辑层单测（share core image 契约的端侧包装）
 *
 * 预览走 my.previewImage 原生 API；裁切走 <image> mode 映射。
 */
import { describe, expect, it } from 'vitest'
import {
  IMAGE_FIT_TO_MODE,
  LH_IMAGE_DEFAULTS,
  getImageClasses,
  getImageMode,
  getPreviewUrls,
} from '../../src/components/lh-image/logic'
import type { LhImageProps } from '../../src/components/lh-image/logic'

const base: LhImageProps = { ...LH_IMAGE_DEFAULTS }

describe('lh-image logic', () => {
  it('默认值与 LH_IMAGE_DEFAULTS 一致', () => {
    expect(LH_IMAGE_DEFAULTS.src).toBe('')
    expect(LH_IMAGE_DEFAULTS.alt).toBe('')
    expect(LH_IMAGE_DEFAULTS.fit).toBe('cover')
    expect(LH_IMAGE_DEFAULTS.preview).toBe(false)
    expect(LH_IMAGE_DEFAULTS.previewSrcList).toEqual([])
    expect(LH_IMAGE_DEFAULTS.lazy).toBe(false)
  })

  it('默认形态：仅基类（未挂 --previewable / --error）', () => {
    expect(getImageClasses(base)).toEqual(['lh-image'])
  })

  it('preview 可点击挂 --previewable（share getImageClassNames 真源）', () => {
    expect(getImageClasses({ ...base, preview: true })).toContain('lh-image--previewable')
    expect(getImageClasses({ ...base, preview: false })).not.toContain('lh-image--previewable')
  })

  it('fit → <image> mode 映射（none / scale-down 偏离已登记）', () => {
    expect(IMAGE_FIT_TO_MODE).toEqual({
      fill: 'scaleToFill',
      contain: 'aspectFit',
      cover: 'aspectFill',
      none: 'center',
      'scale-down': 'aspectFit',
    })
    expect(getImageMode({ ...base, fit: 'contain' })).toBe('aspectFit')
    expect(getImageMode({ ...base, fit: 'cover' })).toBe('aspectFill')
    expect(getImageMode({ ...base, fit: 'scale-down' })).toBe('aspectFit')
    expect(getImageMode({ ...base, fit: 'none' })).toBe('center')
    expect(getImageMode({ ...base, fit: 'fill' })).toBe('scaleToFill')
    // 未知 fit 回退 aspectFill
    expect(getImageMode({ ...base, fit: 'custom' } as never)).toBe('aspectFill')
  })

  it('preview 列表未传退化为 [src]（share normalizePreviewList 真源）', () => {
    expect(getPreviewUrls({ ...base, src: 'a.png', previewSrcList: [] })).toEqual(['a.png'])
    expect(
      getPreviewUrls({ ...base, src: 'a.png', previewSrcList: ['b.png', 'c.png'] }),
    ).toEqual(['b.png', 'c.png'])
  })

  it('类名与预览列表输出可直接喂 setData（字符串 / 字符串数组形态）', () => {
    getImageClasses({ ...base, preview: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
    getPreviewUrls({ ...base, src: 'a.png', previewSrcList: ['b.png'] }).forEach((u) =>
      expect(typeof u).toBe('string'),
    )
    expect(typeof getImageMode({ ...base })).toBe('string')
  })
})
