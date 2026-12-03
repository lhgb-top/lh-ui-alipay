/**
 * lh-barcode 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 编码链路（CODE128 A/B/C 子集择优、EAN-13 校验位）真源在
 * share core/barcode（core 单测唯一一份在 share 仓）；这里测 alipay 端的
 * 视图状态映射（根类名 / 画布几何 / 可读文字 / aria）、模块边长换算、
 * canvas 2d 绘制调度（按 lh-qrcode spec 的 mock 口径：mock canvas 节点 +
 * 记录调用的 ctx + 根容器测量 query）与 properties / observers 调度，
 * 含非法输入（EAN13 校验失败 / CODE128 非 ASCII）与空 value 两条降级路径。
 */
import { describe, expect, it, vi } from 'vitest'
import {
  createLhBarcodeViewState,
  getBarcodeAriaLabel,
  resolveBarcodeCanvasColors,
  resolveBarcodeCell,
  tryEncodeBarcode,
} from '../../src/components/lh-barcode/logic'
import { createLhBarcodeOptions } from '../../src/components/lh-barcode/lh-barcode'
import {
  LH_BARCODE_DEFAULTS,
  type LhBarcodeProps,
} from '../../src/components/lh-barcode/types'
import {
  LH_BARCODE_DEFAULTS as SHARE_DEFAULTS,
  countBarcodeDarkModules,
  encodeBarcode,
} from '@lh-ui/share/lib/core/barcode/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhBarcodeProps = { ...LH_BARCODE_DEFAULTS, value: 'lh-ui' }

/** 记录调用的 mock canvas 2d 上下文（drawBarcodeToCanvas 消费） */
function createMockCtx() {
  const calls: string[] = []
  const record = (name: string) => (...args: unknown[]) =>
    calls.push(`${name}:${args.map((a) => String(a)).join(',')}`)
  const ctx: Record<string, unknown> = {
    fillRect: record('fillRect'),
    clearRect: record('clearRect'),
    scale: record('scale'),
    set fillStyle(v: unknown) {
      calls.push(`fillStyle:${v}`)
    },
  }
  return { ctx, calls }
}

/** mock canvas 2d 节点（fields({ node: true }) 产出形态） */
function createMockCanvas() {
  const { ctx, calls } = createMockCtx()
  const node = {
    width: 0,
    height: 0,
    getContext: () => ctx,
  }
  return { node, ctx, calls }
}

/** createSelectorQuery 的 mock：根容器测量（boundingClientRect.exec）
 * + canvas 节点选取（fields callback + exec 常量键，对齐 lh-qrcode 口径） */
function createFakeQuery(
  rootWidth: number,
  canvas: ReturnType<typeof createMockCanvas>,
) {
  const chain = {
    boundingClientRect() {
      return chain
    },
    fields(_options: Record<string, unknown>, callback?: (res: unknown) => void) {
      if (callback) callback({ node: canvas.node, width: rootWidth, height: 64 })
      return chain
    },
    exec(callback?: (result: unknown[]) => void) {
      if (callback) callback([{ width: rootWidth }])
    },
  }
  return {
    select: (selector: string) => {
      // selector 形态断言（canvas 选取以 #lh-barcode-N 取节点）
      expect(selector === '.lh-barcode' || /^#lh-barcode-\d+$/.test(selector)).toBe(true)
      return chain
    },
  }
}

function mount(
  options: AlipayComponentOptions,
  initialProps?: Record<string, unknown>,
  canvas?: ReturnType<typeof createMockCanvas>,
  rootWidth = 200,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    setData(d: Record<string, unknown>, callback?: () => void) {
      Object.assign(inst.data, d)
      callback?.()
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    createSelectorQuery() {
      return canvas ? createFakeQuery(rootWidth, canvas) : null
    },
  }
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  // ready 触发根容器测量 + canvas 首绘（真实运行时节点挂树后）
  options.lifetimes?.ready?.call(inst)
  return inst
}

interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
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

/** observers 的 setTimeout 0 合流冲刷（scheduleRender 的渲染队列） */
function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

describe('lh-barcode logic（视图状态映射）', () => {
  it('LH_BARCODE_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_BARCODE_DEFAULTS.type).toBe(SHARE_DEFAULTS.type)
    expect(LH_BARCODE_DEFAULTS.height).toBe(SHARE_DEFAULTS.height)
    expect(LH_BARCODE_DEFAULTS.margin).toBe(SHARE_DEFAULTS.margin)
    expect(LH_BARCODE_DEFAULTS.showText).toBe(SHARE_DEFAULTS.showText)
    expect(LH_BARCODE_DEFAULTS.type).toBe('CODE128')
    expect(LH_BARCODE_DEFAULTS.height).toBe(64)
    expect(LH_BARCODE_DEFAULTS.margin).toBe(10)
    expect(LH_BARCODE_DEFAULTS.showText).toBe(false)
  })

  it('tryEncodeBarcode：CODE128 / EAN13（12 位补校验位）/ 非法输入回 null', () => {
    const code128 = tryEncodeBarcode({ ...base })
    expect(code128?.type).toBe('CODE128')
    expect(code128?.text).toBe('lh-ui')
    // EAN13：12 位自动补校验位，结果 13 位
    const ean = tryEncodeBarcode({ ...base, value: '690123456789', type: 'EAN13' })
    expect(ean?.type).toBe('EAN13')
    expect(ean?.text).toHaveLength(13)
    expect(ean?.text).toBe(encodeBarcode('690123456789', { type: 'EAN13' }).text)
    // 非法：EAN13 13 位校验不通过（篡改末位校验码）
    const badCheck = `${ean!.text.slice(0, 12)}${ean!.text[12] === '0' ? '1' : '0'}`
    expect(tryEncodeBarcode({ ...base, value: badCheck, type: 'EAN13' })).toBeNull()
    // 非法：CODE128 含非 ASCII（中文）
    expect(tryEncodeBarcode({ ...base, value: '中文' })).toBeNull()
    // 空值：不编码（空态）
    expect(tryEncodeBarcode({ ...base, value: '' })).toBeNull()
  })

  it('模块边长换算：画布逻辑宽 / 模块总数（含静区）', () => {
    const result = encodeBarcode('lh-ui')
    expect(resolveBarcodeCell(result, 200)).toBe(200 / result.modules)
    const ean = encodeBarcode('690123456789', { type: 'EAN13' })
    expect(resolveBarcodeCell(ean, 226)).toBe(226 / ean.modules)
    // 容错：modules 0 → 0（空态不除零）
    expect(resolveBarcodeCell({ ...result, modules: 0 }, 200)).toBe(0)
  })

  it('canvas 取色兜底：未传色走与亮色令牌同源的常量', () => {
    expect(resolveBarcodeCanvasColors({ ...base }).color).toBe('#1D2129')
    expect(resolveBarcodeCanvasColors({ ...base }).bgColor).toBe('#FFFFFF')
    const custom = resolveBarcodeCanvasColors({ ...base, color: '#B23A3A', bgColor: '#F5F5F5' })
    expect(custom.color).toBe('#B23A3A')
    expect(custom.bgColor).toBe('#F5F5F5')
    // 空串视为未传（走兜底）
    const dirty = resolveBarcodeCanvasColors({ ...base, color: '', bgColor: '' })
    expect(dirty.color).toBe('#1D2129')
    expect(dirty.bgColor).toBe('#FFFFFF')
  })

  it('aria：码值截断兜底，空值取 locales「条形码」语义', () => {
    expect(getBarcodeAriaLabel({ ...base, value: '6901234567890' })).toBe('6901234567890')
    const long = 'A'.repeat(40)
    expect(getBarcodeAriaLabel({ ...base, value: long })).toBe(`${'A'.repeat(32)}…`)
    expect(getBarcodeAriaLabel({ ...base, value: '' })).toBe('条形码')
  })

  it('视图状态：测量宽优先，定宽回退（modules × 2）', () => {
    const result = encodeBarcode('lh-ui')
    const measured = createLhBarcodeViewState({ ...base }, 200)
    expect(measured.canvasWidth).toBe(200)
    expect(measured.canvasHeight).toBe(64)
    expect(measured.modules).toBe(result.modules)
    expect(measured.codeText).toBe('lh-ui')
    // 测量失败 / 宽度 0 → 定宽回退
    const fallback = createLhBarcodeViewState({ ...base }, 0)
    expect(fallback.canvasWidth).toBe(result.modules * 2)
    // 空态：modules 0、画布按最小回退宽占位
    const empty = createLhBarcodeViewState({ ...base, value: '' }, 0)
    expect(empty.modules).toBe(0)
    expect(empty.canvasWidth).toBe(2)
    expect(empty.codeText).toBe('')
    // show-text 与 aria
    const withText = createLhBarcodeViewState({ ...base, showText: true }, 200)
    expect(withText.showText).toBe(true)
    expect(withText.ariaRole).toBe('img')
    expect(withText.ariaLabel).toBe('lh-ui')
  })
})

describe('lh-barcode Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhBarcodeOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props.type?.value).toBe('CODE128')
    expect(props.height?.value).toBe(64)
    expect(props.margin?.value).toBe(10)
    expect(props.color?.value).toBe('')
    expect(props['bg-color']?.value).toBe('')
    expect(props['show-text']?.value).toBe(false)
  })

  it('ready 完成根容器测量 + 首绘（背景 + 条纹模块，DPR 物理像素对齐）', () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhBarcodeOptions(), { value: 'lh-ui' }, canvas)
    const result = encodeBarcode('lh-ui')
    const cell = resolveBarcodeCell(result, 200)
    expect(inst.data.canvasWidth).toBe(200)
    expect(inst.data.canvasHeight).toBe(64)
    // canvas 后备存储按 dpr=1 对齐（vitest 环境无 my 全局）
    expect(canvas.node.width).toBe(200)
    expect(canvas.node.height).toBe(64)
    expect(inst.data.canvasId).toMatch(/^lh-barcode-\d+$/)
    // 背景整块 fillRect（share 契约「背景由 bgColor 层负责」的端侧落地）
    expect(canvas.calls).toContain('fillRect:0,0,200,64')
    // 条纹：fillRect 总数 = 1（背景） + 深色模块数（share 计数同源）
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(
      1 + countBarcodeDarkModules(result),
    )
    // 取色兜底（未传 color / bg-color）
    expect(canvas.calls).toContain('fillStyle:#FFFFFF')
    expect(canvas.calls).toContain('fillStyle:#1D2129')
    // 首条深色模块坐标 = 静区内首个条模块（x = 模块下标 × cell）
    const firstDark = result.bits.indexOf(1)
    expect(canvas.calls).toContain(
      `fillRect:${firstDark * cell},0,${String(cell)},64`,
    )
  })

  it('observers 联动：value 变化重新编码并重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    const first = canvas.calls.filter((c) => c.startsWith('fillRect:')).length
    patchProps(inst, options, { value: '690123456789', type: 'EAN13' })
    await flush()
    const result = encodeBarcode('690123456789', { type: 'EAN13' })
    expect(inst.data.codeText).toBe(result.text)
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(
      first + 1 + countBarcodeDarkModules(result),
    )
  })

  it('observers 联动：show-text 渲染可读文字（EAN13 为 13 位数字）', async () => {
    const canvas = createMockCanvas()
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: '690123456789', type: 'EAN13' }, canvas)
    expect(inst.data.showText).toBe(false)
    patchProps(inst, options, { 'show-text': true })
    await flush()
    expect(inst.data.showText).toBe(true)
    expect(inst.data.codeText).toBe(encodeBarcode('690123456789', { type: 'EAN13' }).text)
  })

  it('observers 联动：自定义前景 / 背景色落到 canvas 绘制', async () => {
    const canvas = createMockCanvas()
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    patchProps(inst, options, { color: '#B23A3A', 'bg-color': '#F3EDE2' })
    await flush()
    expect(canvas.calls).toContain('fillStyle:#B23A3A')
    expect(canvas.calls).toContain('fillStyle:#F3EDE2')
  })

  it('非法输入（EAN13 校验失败）：守卫降级空态（清屏 + 告警，无绘制）', async () => {
    const canvas = createMockCanvas()
    const options = createLhBarcodeOptions()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // 13 位但校验码被篡改（encode 抛 RangeError，share 契约）
    const badCheck = `${'690123456789'.slice(0, 12)}${encodeBarcode('690123456789', { type: 'EAN13' }).text[12] === '0' ? '1' : '0'}`
    const inst = mount(options, { value: badCheck, type: 'EAN13' }, canvas)
    await flush()
    expect(inst.data.modules).toBe(0)
    // 清屏已执行，但无任何 fillRect（既无背景也无条纹）
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(0)
    expect(canvas.calls.filter((c) => c.startsWith('clearRect:')).length).toBeGreaterThan(0)
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('空 value：清空画布（清屏，无编码无绘制）', async () => {
    const canvas = createMockCanvas()
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    const painted = canvas.calls.filter((c) => c.startsWith('fillRect:')).length
    expect(painted).toBeGreaterThan(0)
    patchProps(inst, options, { value: '' })
    await flush()
    expect(canvas.calls).toContain('clearRect:0,0,200,64')
    // 重绘零新增 fillRect（空态：无背景也无条纹）
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(painted)
    expect(inst.data.ariaLabel).toBe('条形码')
  })

  it('无 query 环境（createSelectorQuery 缺失）静默降级，视图层不崩', async () => {
    const options = createLhBarcodeOptions()
    const inst = mount(options, { value: 'lh-ui' })
    await flush()
    // 定宽回退形态（modules × 2），无 canvas 可绘但不抛错
    const result = encodeBarcode('lh-ui')
    expect(inst.data.canvasWidth).toBe(result.modules * 2)
    expect(inst.data.ariaLabel).toBe('lh-ui')
  })

  it('纯受控：无事件抛出', () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhBarcodeOptions(), { value: 'lh-ui' }, canvas)
    expect(inst.events).toEqual([])
  })
})
