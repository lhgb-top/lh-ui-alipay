/**
 * lh-watermark 单测：端侧 logic 胶水（CSS 网格平铺形态）
 */
import { describe, expect, it } from 'vitest'
import {
  buildWatermarkCells,
  createLhWatermarkViewState,
  LH_WATERMARK_CELL_LIMIT,
} from '../../src/components/lh-watermark/logic'
import { createLhWatermarkOptions } from '../../src/components/lh-watermark/lh-watermark'
import { LH_WATERMARK_DEFAULTS } from '../../src/components/lh-watermark/types'

const base = { ...LH_WATERMARK_DEFAULTS }

describe('lh-watermark logic（CSS 网格平铺视图状态映射）', () => {
  it('默认值与 LH_WATERMARK_DEFAULTS 一致', () => {
    expect(LH_WATERMARK_DEFAULTS.opacity).toBe(0.15)
    expect(LH_WATERMARK_DEFAULTS.rotate).toBe(-22)
    expect(LH_WATERMARK_DEFAULTS.gapX).toBe(100)
    expect(LH_WATERMARK_DEFAULTS.fullscreen).toBe(false)
    expect(LH_WATERMARK_DEFAULTS.disabled).toBe(false)
  })

  it('默认视图状态：无内容不渲染层', () => {
    const view = createLhWatermarkViewState(base)
    expect(view.renderLayer).toBe(false)
    expect(view.cells).toEqual([])
    expect(view.classes).toContain('lh-watermark')
    expect(view.ariaLabel).toBe('水印')
    expect(view.layerStyle).toContain('opacity:0.15')
  })

  it('content 模式：渲染层 + 文案 + CSS 变量', () => {
    const view = createLhWatermarkViewState({
      ...base,
      content: 'lh-ui\n家印',
      rotate: -30,
      opacity: 0.2,
    })
    expect(view.renderLayer).toBe(true)
    expect(view.text).toBe('lh-ui\n家印')
    expect(view.layerStyle).toContain('--lh-watermark-rotate:-30deg')
    expect(view.layerStyle).toContain('opacity:0.2')
    expect(view.layerStyle).toContain('z-index:100')
  })

  it('fontColor 透传为 CSS 变量', () => {
    const view = createLhWatermarkViewState({ ...base, content: '家印', fontColor: '#f00' })
    expect(view.layerStyle).toContain('--lh-watermark-color:#f00')
  })

  it('fullscreen：根类名带修饰', () => {
    const view = createLhWatermarkViewState({ ...base, fullscreen: true })
    expect(view.classes).toContain('lh-watermark--fullscreen')
  })

  it('buildWatermarkCells：容器尺寸 → 网格单元（上限守卫）', () => {
    const cells = buildWatermarkCells({ ...base, content: '家印', gapX: 200 }, 400, 300)
    expect(cells.length).toBeGreaterThan(0)
    expect(cells[0].cellStyle).toContain('left:0px')
    expect(new Set(cells.map((c) => c.key)).size).toBe(cells.length)
  })

  it('buildWatermarkCells：零尺寸容器返回空数组；极端尺寸走上限', () => {
    expect(buildWatermarkCells({ ...base, content: '家印' }, 0, 100)).toEqual([])
    const cells = buildWatermarkCells({ ...base, content: '家印', gapX: 1 }, 10000, 10000)
    expect(cells.length).toBe(LH_WATERMARK_CELL_LIMIT)
  })

  it('image 模式：渲染层判定为 true（image 优先）', () => {
    const view = createLhWatermarkViewState({ ...base, image: 'logo.png' })
    expect(view.renderLayer).toBe(true)
  })

  it('properties 默认值与 LH_WATERMARK_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhWatermarkOptions().properties as Record<string, { value?: unknown }>
    expect(props.opacity?.value).toBe(0.15)
    expect(props.rotate?.value).toBe(-22)
    expect(props['gap-x']?.value).toBe(100)
    expect(props.fullscreen?.value).toBe(false)
    expect(props.disabled?.value).toBe(false)
    expect(props.content?.value).toBe('')
  })
})
