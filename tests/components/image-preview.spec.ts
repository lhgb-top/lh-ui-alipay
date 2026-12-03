/**
 * lh-image-preview 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 下标换算 / 开放判定 / 下标文案 / aria 真源在 share core/image-preview
 * （core 单测唯一一份在 share 仓）；这里测 alipay 端的薄壳形态：
 * buildOpenParams 的归一与空数组守卫（纯函数）、视图状态映射、
 * open / close 方法的调度（my.previewImage 全局 mock：success →
 * 受控态回写 + change 事件；fail → 告警兜底；无 my 全局的降级路径）。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildOpenParams,
  createLhImagePreviewViewState,
  LH_IMAGE_PREVIEW_CLOSED,
} from '../../src/components/lh-image-preview/logic'
import { createLhImagePreviewOptions } from '../../src/components/lh-image-preview/lh-image-preview'
import {
  LH_IMAGE_PREVIEW_DEFAULTS,
  type LhImagePreviewProps,
} from '../../src/components/lh-image-preview/types'
import { LH_IMAGE_PREVIEW_DEFAULTS as SHARE_DEFAULTS } from '@lh-ui/share/lib/core/image-preview/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'
import fs from 'node:fs'
import path from 'node:path'

const base: LhImagePreviewProps = { ...LH_IMAGE_PREVIEW_DEFAULTS }

const IMAGES = ['https://cdn/a.png', 'https://cdn/b.png', 'https://cdn/c.png']

/** my.previewImage 调用记录形态 */
type PreviewCall = {
  urls: string[]
  current?: number
  success?: () => void
  fail?: (error: unknown) => void
}

/** 安装 my.previewImage 全局 mock（behavior 控制回调触发） */
function installMy(behavior: 'success' | 'fail' | 'hold' = 'success') {
  const calls: PreviewCall[] = []
  const impl = (options: PreviewCall) => {
    calls.push(options)
    if (behavior === 'success') options.success?.()
    else if (behavior === 'fail') options.fail?.(new Error('预览唤起失败'))
    // 'hold'：不触发回调（模拟回调延迟）
  }
  ;(globalThis as Record<string, unknown>).my = { previewImage: impl }
  return calls
}

/** 卸载 my 全局（vitest / node 环境本无 my） */
function uninstallMy() {
  delete (globalThis as Record<string, unknown>).my
}

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  readProps(): LhImagePreviewProps
  updateViewState(): void
  applyOpen(index: number): void
  open(index?: number): void
  close(): void
}

function mount(
  options: AlipayComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    createSelectorQuery() {
      return null
    },
  } as unknown as FakeInstance
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  return inst
}

/** properties 变化 → 触发相关 observers */
function patchProps(
  inst: FakeInstance,
  options: AlipayComponentOptions,
  patch: Record<string, unknown>,
) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

describe('lh-image-preview logic（视图状态映射 + open 参数构建）', () => {
  it('LH_IMAGE_PREVIEW_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_IMAGE_PREVIEW_DEFAULTS.loop).toBe(SHARE_DEFAULTS.loop)
    expect(LH_IMAGE_PREVIEW_DEFAULTS.showIndex).toBe(SHARE_DEFAULTS.showIndex)
    expect(LH_IMAGE_PREVIEW_DEFAULTS.swipeDuration).toBe(SHARE_DEFAULTS.swipeDuration)
    expect(LH_IMAGE_PREVIEW_DEFAULTS.closeOnPressOverlay).toBe(
      SHARE_DEFAULTS.closeOnPressOverlay,
    )
    expect(LH_IMAGE_PREVIEW_DEFAULTS.showClose).toBe(SHARE_DEFAULTS.showClose)
    expect(LH_IMAGE_PREVIEW_DEFAULTS.minZoom).toBe(SHARE_DEFAULTS.minZoom)
    expect(LH_IMAGE_PREVIEW_DEFAULTS.maxZoom).toBe(SHARE_DEFAULTS.maxZoom)
    expect(LH_IMAGE_PREVIEW_CLOSED).toBe(-1)
  })

  it('buildOpenParams：未传 index 默认 0', () => {
    expect(buildOpenParams({ ...base, images: IMAGES })).toEqual({
      urls: IMAGES,
      current: 0,
    })
  })

  it('buildOpenParams：显式下标直传', () => {
    expect(buildOpenParams({ ...base, images: IMAGES }, 2)).toEqual({
      urls: IMAGES,
      current: 2,
    })
  })

  it('buildOpenParams：loop 时越界下标按总数取模回绕（含负数）', () => {
    expect(buildOpenParams({ ...base, images: IMAGES }, 4)?.current).toBe(1)
    expect(buildOpenParams({ ...base, images: IMAGES }, 3)?.current).toBe(0)
    expect(buildOpenParams({ ...base, images: IMAGES }, -1)?.current).toBe(2)
  })

  it('buildOpenParams：非 loop 时越界下标钳制到边界', () => {
    expect(buildOpenParams({ ...base, images: IMAGES, loop: false }, 4)?.current).toBe(2)
    expect(buildOpenParams({ ...base, images: IMAGES, loop: false }, -1)?.current).toBe(0)
  })

  it('buildOpenParams：空图片列表守卫返回 null', () => {
    expect(buildOpenParams({ ...base, images: [] })).toBeNull()
    expect(buildOpenParams({ ...base })).toBeNull()
  })

  it('buildOpenParams：images 归一去空（share resolveImagePreviewProps 真源）', () => {
    expect(buildOpenParams({ ...base, images: ['', 'a.png', ''] }, 0)).toEqual({
      urls: ['a.png'],
      current: 0,
    })
  })

  it('视图状态：关闭态（model-value = -1）', () => {
    const view = createLhImagePreviewViewState({ ...base, images: IMAGES })
    expect(view.open).toBe(false)
    expect(view.indexText).toBe('')
    expect(view.ariaLabel).toBe('图片预览')
  })

  it('视图状态：开放态产出下标文案与 aria（share 真源）', () => {
    const view = createLhImagePreviewViewState({ ...base, images: IMAGES, modelValue: 1 })
    expect(view.open).toBe(true)
    expect(view.indexText).toBe('2 / 3')
    expect(view.ariaLabel).toBe('图片预览 第 2 / 3 张')
  })

  it('logic 层保持纯函数：不引用 my 全局（平台 API 只在组件方法层调用）', () => {
    const source = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lh-image-preview/logic.ts'),
      'utf-8',
    )
    expect(source).not.toMatch(/\bmy\b/)
    expect(source).not.toMatch(/\bdocument\b/)
    expect(source).not.toMatch(/\bwindow\b/)
  })
})

describe('lh-image-preview Component 调度模拟', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    installMy()
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    uninstallMy()
    warnSpy.mockRestore()
  })

  it('properties 默认值与契约一致（含占位属性）', () => {
    const props = createLhImagePreviewOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(props.images?.value).toEqual([])
    expect(props['model-value']?.value).toBe(-1)
    expect(props.loop?.value).toBe(true)
    expect(props['show-index']?.value).toBe(true)
    expect(props['swipe-duration']?.value).toBe(300)
    expect(props['close-on-press-overlay']?.value).toBe(true)
    expect(props['show-close']?.value).toBe(true)
    expect(props['min-zoom']?.value).toBe(1)
    expect(props['max-zoom']?.value).toBe(3)
  })

  it('attached 产出首屏视图数据（关闭态）', () => {
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    expect(inst.data.open).toBe(false)
    expect(inst.data.indexText).toBe('')
    expect(inst.data.ariaLabel).toBe('图片预览')
  })

  it('open 默认下标 0：调 my.previewImage 传 urls + current 下标（非 URL 字符串）', () => {
    const calls = installMy()
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    inst.open()
    expect(calls).toHaveLength(1)
    expect(calls[0].urls).toEqual(IMAGES)
    expect(calls[0].current).toBe(0)
    // 成功后受控态回写 + change 事件
    expect(inst.data['model-value']).toBe(0)
    expect(inst.events).toEqual([{ name: 'change', detail: { index: 0 } }])
  })

  it('open 指定下标：归一后落到 current 与 change 事件', () => {
    const calls = installMy()
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    inst.open(2)
    expect(calls[0].current).toBe(2)
    expect(inst.data['model-value']).toBe(2)
    expect(inst.events).toEqual([{ name: 'change', detail: { index: 2 } }])
  })

  it('open 循环归一：loop=true 时越界下标回绕（4 → 1）', () => {
    const calls = installMy()
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    inst.open(4)
    expect(calls[0].current).toBe(1)
    expect(inst.events).toEqual([{ name: 'change', detail: { index: 1 } }])
  })

  it('open 非循环钳制：loop=false 时越界下标收敛到末张（4 → 2）', () => {
    const calls = installMy()
    const inst = mount(
      createLhImagePreviewOptions(),
      { images: IMAGES, loop: false },
    )
    inst.open(4)
    expect(calls[0].current).toBe(2)
    expect(inst.events).toEqual([{ name: 'change', detail: { index: 2 } }])
  })

  it('open 空数组守卫：不唤起原生预览、不改受控态、不抛事件', () => {
    const calls = installMy()
    const inst = mount(createLhImagePreviewOptions(), { images: [] })
    inst.open()
    expect(calls).toHaveLength(0)
    expect(inst.data['model-value']).toBeUndefined()
    expect(inst.events).toEqual([])
    expect(warnSpy).toHaveBeenCalled()
  })

  it('open fail 兜底：告警且不改受控态、不抛事件', () => {
    const calls = installMy('fail')
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    inst.open(1)
    expect(calls).toHaveLength(1)
    expect(calls[0].fail).toBeDefined()
    expect(inst.data['model-value']).toBeUndefined()
    expect(inst.events).toEqual([])
    expect(warnSpy).toHaveBeenCalled()
  })

  it('open 回调未触发（hold）：受控态与事件保持关闭态', () => {
    installMy('hold')
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    inst.open(1)
    expect(inst.data['model-value']).toBeUndefined()
    expect(inst.events).toEqual([])
  })

  it('无 my 全局时降级：open 同步走受控态机（setData + change）', () => {
    uninstallMy()
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES })
    inst.open(2)
    expect(inst.data['model-value']).toBe(2)
    expect(inst.events).toEqual([{ name: 'change', detail: { index: 2 } }])
  })

  it('close：置 model-value = -1 并抛 close 事件（无原生关闭 API，端差异登记）', () => {
    const inst = mount(createLhImagePreviewOptions(), { images: IMAGES, 'model-value': 1 })
    inst.close()
    expect(inst.data['model-value']).toBe(-1)
    expect(inst.events).toEqual([{ name: 'close', detail: {} }])
  })

  it('observers 联动：model-value 变化重算视图状态', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images: IMAGES })
    expect(inst.data.open).toBe(false)
    patchProps(inst, options, { 'model-value': 1 })
    expect(inst.data.open).toBe(true)
    expect(inst.data.indexText).toBe('2 / 3')
    expect(inst.data.ariaLabel).toBe('图片预览 第 2 / 3 张')
    patchProps(inst, options, { 'model-value': -1 })
    expect(inst.data.open).toBe(false)
    expect(inst.data.indexText).toBe('')
  })

  it('observers 联动：images 变化重算视图状态', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images: IMAGES, 'model-value': 1 })
    expect(inst.data.open).toBe(true)
    patchProps(inst, options, { images: [] })
    // 空列表：model-value >= 0 也不再视为开放（share isPreviewOpen 真源）
    expect(inst.data.open).toBe(false)
    expect(inst.data.indexText).toBe('')
  })

  it('observers 联动：不相关属性变化不重算（observer 只监听 model-value / images）', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images: IMAGES })
    patchProps(inst, options, { loop: false, 'show-index': false })
    expect(inst.data.open).toBe(false)
    expect(Object.keys(options.observers ?? {})).toEqual(['model-value, images'])
  })
})
