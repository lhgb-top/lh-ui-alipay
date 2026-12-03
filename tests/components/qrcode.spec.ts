/**
 * lh-qrcode 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 编码链路（UTF-8 字节模式 → Reed-Solomon 纠错 → 掩码择优 → 矩阵）真源在
 * share core/qrcode（core 单测唯一一份在 share 仓）；这里测 alipay 端的
 * 视图状态映射（根类名 / aria / 画布尺寸预算）、单模块像素边长换算、
 * canvas 2d 绘制调度（按 lh-chart / lh-circle-progress spec 的 mock 口径：
 * mock canvas 节点 + 记录调用的 ctx）与 properties / observers 调度，
 * 含超容量 try/catch 空态与空 value 清空两条降级路径。
 */
import { describe, expect, it, vi } from 'vitest'
import {
  createLhQrcodeViewState,
  getQrcodeAriaLabel,
  resolveQrcodeCanvasColors,
  resolveQrcodeCell,
} from '../../src/components/lh-qrcode/logic'
import { createLhQrcodeOptions } from '../../src/components/lh-qrcode/lh-qrcode'
import {
  LH_QRCODE_DEFAULTS,
  type LhQrcodeProps,
} from '../../src/components/lh-qrcode/types'
import {
  LH_QRCODE_DEFAULTS as SHARE_DEFAULTS,
  countQrcodeDarkModules,
  encodeQrcode,
} from '@lh-ui/share/lib/core/qrcode/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhQrcodeProps = { ...LH_QRCODE_DEFAULTS }

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
}

/** 记录调用的 mock canvas 2d 上下文（drawQrcodeToCanvas 消费） */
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

/** createSelectorQuery 的 mock（对齐 lh-chart / lh-circle-progress spec 口径） */
function createFakeQuery(canvas: ReturnType<typeof createMockCanvas>) {
  return {
    select: (selector: string) => ({
      fields: (options: Record<string, unknown>, callback?: (res: unknown) => void) => {
        // selector 形态断言（组件以 #lh-qrcode-N 取节点）
        expect(selector.startsWith('#lh-qrcode-')).toBe(true)
        if (callback) {
          callback({ node: canvas.node, width: 120, height: 120 })
        }
        return { exec: () => {} }
      },
    }),
  }
}

function mount(
  options: AlipayComponentOptions,
  initialProps?: Record<string, unknown>,
  canvas?: ReturnType<typeof createMockCanvas>,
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
      return canvas ? createFakeQuery(canvas) : null
    },
  }
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  // ready 触发 canvas 首绘（真实运行时节点挂树后）
  options.lifetimes?.ready?.call(inst)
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

/** observers 的 setTimeout 0 合流冲刷（scheduleRender 的渲染队列） */
function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

/** 期望首个深色模块（左上定位图案角点 modules[0][0] 恒暗）的 fillRect 记录 */
function firstDarkFillRect(matrixSize: number, margin: number, canvasSize: number): string {
  const cell = resolveQrcodeCell({ size: matrixSize, margin } as never, canvasSize)
  return `fillRect:${margin * cell},${margin * cell},${cell},${cell}`
}

describe('lh-qrcode logic（视图状态映射）', () => {
  it('LH_QRCODE_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_QRCODE_DEFAULTS.level).toBe(SHARE_DEFAULTS.level)
    expect(LH_QRCODE_DEFAULTS.version).toBe(SHARE_DEFAULTS.version)
    expect(LH_QRCODE_DEFAULTS.margin).toBe(SHARE_DEFAULTS.margin)
    expect(LH_QRCODE_DEFAULTS.level).toBe('M')
    expect(LH_QRCODE_DEFAULTS.version).toBe(0)
    expect(LH_QRCODE_DEFAULTS.margin).toBe(4)
    // size 为端上渲染默认（share 编码选项不含尺寸），与 --lh-qrcode-size 令牌同值
    expect(LH_QRCODE_DEFAULTS.size).toBe(120)
  })

  it('默认视图状态：根类名 / 画布尺寸 / aria', () => {
    const view = createLhQrcodeViewState({ ...base, value: 'lh-ui' })
    expect(view.classes).toEqual(['lh-qrcode'])
    expect(view.canvasSize).toBe(120)
    expect(view.ariaRole).toBe('img')
    expect(view.ariaLabel).toBe('lh-ui')
  })

  it('size 透传到画布尺寸（canvas 内联宽高基准）', () => {
    const view = createLhQrcodeViewState({ ...base, size: 200 })
    expect(view.canvasSize).toBe(200)
  })

  it('canvas 取色兜底：未传色走与亮色令牌同源的常量', () => {
    const fallback = resolveQrcodeCanvasColors({ ...base })
    expect(fallback.color).toBe('#1D2129')
    expect(fallback.bgColor).toBe('#FFFFFF')
    const custom = resolveQrcodeCanvasColors({ ...base, color: '#B23A3A', bgColor: '#F5F5F5' })
    expect(custom.color).toBe('#B23A3A')
    expect(custom.bgColor).toBe('#F5F5F5')
    // 空串视为未传（走兜底）
    const dirty = resolveQrcodeCanvasColors({ ...base, color: '', bgColor: '' })
    expect(dirty.color).toBe('#1D2129')
    expect(dirty.bgColor).toBe('#FFFFFF')
  })

  it('单模块像素边长：画布边长 /（矩阵每边模块数 + 两侧静默区）', () => {
    const matrix = encodeQrcode('lh-ui')
    expect(resolveQrcodeCell(matrix, 120)).toBe(120 / (matrix.size + matrix.margin * 2))
    // margin 变化改变总分母
    const tight = encodeQrcode('lh-ui', { margin: 2 })
    expect(resolveQrcodeCell(tight, 120)).toBe(120 / 25)
  })

  it('aria：label 优先，未传时以 value 兜底（超长截断 + 省略号）', () => {
    expect(getQrcodeAriaLabel({ ...base, label: '扫码登录' })).toBe('扫码登录')
    expect(getQrcodeAriaLabel({ ...base, value: 'https://lh-ui.dev' })).toBe(
      'https://lh-ui.dev',
    )
    const long = 'A'.repeat(40)
    expect(getQrcodeAriaLabel({ ...base, value: long })).toBe(`${'A'.repeat(32)}…`)
    expect(getQrcodeAriaLabel({ ...base, label: '名片', value: long })).toBe('名片')
    expect(getQrcodeAriaLabel({ ...base, value: '' })).toBe('')
  })
})

describe('lh-qrcode Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhQrcodeOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(props.value?.value).toBe('')
    expect(props.level?.value).toBe('M')
    expect(props.version?.value).toBe(0)
    expect(props.margin?.value).toBe(4)
    expect(props.color?.value).toBe('')
    expect(props['bg-color']?.value).toBe('')
    expect(props.size?.value).toBe(120)
    expect(props.label?.value).toBe('')
  })

  it('attached 产出首屏视图数据（含 canvasId），ready 完成首绘（背景 + 深色模块）', () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhQrcodeOptions(), { value: 'lh-ui' }, canvas)
    expect(inst.data.classes).toEqual(['lh-qrcode'])
    expect(inst.data.canvasSize).toBe(120)
    expect(String(inst.data.canvasId)).toMatch(/^lh-qrcode-\d+$/)
    expect(inst.data.ariaRole).toBe('img')
    expect(inst.data.ariaLabel).toBe('lh-ui')
    // canvas 后备存储按 dpr=1 对齐（vitest 环境无 my 全局）
    expect(canvas.node.width).toBe(120)
    expect(canvas.node.height).toBe(120)
    // 背景整块 fillRect（total * cell = 画布边长；浮点运算与实现同式）
    const matrix = encodeQrcode('lh-ui')
    const cell = resolveQrcodeCell(matrix, 120)
    const total = matrix.size + matrix.margin * 2
    expect(canvas.calls).toContain(`fillRect:0,0,${String(total * cell)},${String(total * cell)}`)
    // 深色模块逐个 fillRect：1（背景） + 暗模块数（share 计数同源）
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(
      1 + countQrcodeDarkModules(matrix),
    )
    // 首个深色模块（左上定位图案角点）落在静默区内边
    expect(canvas.calls).toContain(firstDarkFillRect(matrix.size, matrix.margin, 120))
    // canvas 取色兜底（未传 color / bg-color）
    expect(canvas.calls).toContain('fillStyle:#FFFFFF')
    expect(canvas.calls).toContain('fillStyle:#1D2129')
  })

  it('无 canvas 环境（createSelectorQuery 缺失）静默降级，视图层不崩', () => {
    const inst = mount(createLhQrcodeOptions(), { value: 'lh-ui' })
    expect(inst.data.ariaLabel).toBe('lh-ui')
    expect(inst.data.classes).toEqual(['lh-qrcode'])
  })

  it('observers 联动：value 变化重新编码并重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    const first = canvas.calls.filter((c) => c.startsWith('fillRect:')).length
    patchProps(inst, options, { value: 'https://lh-ui.dev/alipay' })
    await flush()
    expect(inst.data.ariaLabel).toBe('https://lh-ui.dev/alipay')
    // 重绘：fillRect 总数 = 1 + 新矩阵暗模块数（与首绘 不同）
    const matrix = encodeQrcode('https://lh-ui.dev/alipay')
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(
      first + 1 + countQrcodeDarkModules(matrix),
    )
  })

  it('observers 联动：level 透传到编码（同文本 L/M 选不同版本 → 不同像素坐标）', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    // 15 字节：v1-L 容量 17 够用，v1-M 容量 14 不够 → M 选 v2（25×25）
    const text = 'A'.repeat(15)
    const inst = mount(options, { value: text, level: 'L' }, canvas)
    const atL = encodeQrcode(text, { level: 'L' })
    expect(atL.version).toBe(1)
    expect(canvas.calls).toContain(firstDarkFillRect(atL.size, atL.margin, 120))

    patchProps(inst, options, { level: 'M' })
    await flush()
    const atM = encodeQrcode(text, { level: 'M' })
    expect(atM.version).toBe(2)
    expect(canvas.calls).toContain(firstDarkFillRect(atM.size, atM.margin, 120))
    // 两级坐标不同（cell 不同），证明 level 真的进了编码
    expect(firstDarkFillRect(atL.size, atL.margin, 120)).not.toBe(
      firstDarkFillRect(atM.size, atM.margin, 120),
    )
  })

  it('observers 联动：version 透传到编码（强制 v2 → 25×25 矩阵）', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    patchProps(inst, options, { version: 2 })
    await flush()
    const forced = encodeQrcode('lh-ui', { version: 2 })
    expect(forced.size).toBe(25)
    expect(forced.version).toBe(2)
    expect(canvas.calls).toContain(firstDarkFillRect(25, forced.margin, 120))
  })

  it('observers 联动：margin 透传到编码（margin=2 → 总分母 25，cell=4.8）', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    patchProps(inst, options, { margin: 2 })
    await flush()
    const tight = encodeQrcode('lh-ui', { margin: 2 })
    expect(tight.margin).toBe(2)
    expect(resolveQrcodeCell(tight, 120)).toBe(4.8)
    expect(canvas.calls).toContain(firstDarkFillRect(tight.size, 2, 120))
  })

  it('超容量文本：try/catch 守卫降级空态（清屏 + 告警，无 fillRect 模块）', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // 2000 字节超出 v40-H 容量（1273），encodeQrcode 抛错（share 契约）
    mount(options, { value: 'A'.repeat(2000), level: 'H' }, canvas)
    await flush()
    // 清屏已执行，但没有任何绘制调用（既无背景也无模块）
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(0)
    expect(canvas.calls.filter((c) => c.startsWith('clearRect:')).length).toBeGreaterThan(0)
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('空 value：清空画布（清屏，无编码无绘制）', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    const painted = canvas.calls.filter((c) => c.startsWith('fillRect:')).length
    expect(painted).toBeGreaterThan(0)
    patchProps(inst, options, { value: '' })
    await flush()
    expect(canvas.calls).toContain('clearRect:0,0,120,120')
    // 重绘零新增 fillRect（空态：无背景也无模块）
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(painted)
    expect(inst.data.ariaLabel).toBe('')
  })

  it('observers 联动：自定义前景 / 背景色落到 canvas 绘制', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    patchProps(inst, options, { color: '#B23A3A', 'bg-color': '#F5F5F5' })
    await flush()
    expect(canvas.calls).toContain('fillStyle:#B23A3A')
    expect(canvas.calls).toContain('fillStyle:#F5F5F5')
  })

  it('observers 联动：size 变化重建画布后备存储后重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    expect(canvas.node.width).toBe(120)
    patchProps(inst, options, { size: 200 })
    await flush()
    expect(inst.data.canvasSize).toBe(200)
    expect(canvas.node.width).toBe(200)
    expect(canvas.node.height).toBe(200)
    // 重建后重绘：背景 fillRect 尺寸 = 新画布边长（浮点运算与实现同式）
    const cell200 = resolveQrcodeCell(encodeQrcode('lh-ui'), 200)
    const total200 = 21 + 8
    expect(canvas.calls).toContain(
      `fillRect:0,0,${String(total200 * cell200)},${String(total200 * cell200)}`,
    )
  })

  it('observers 联动：label 变化更新 aria 可达名称（优先 value 兜底）', async () => {
    const canvas = createMockCanvas()
    const options = createLhQrcodeOptions()
    const inst = mount(options, { value: 'lh-ui' }, canvas)
    expect(inst.data.ariaLabel).toBe('lh-ui')
    patchProps(inst, options, { label: '支付二维码' })
    await flush()
    expect(inst.data.ariaLabel).toBe('支付二维码')
  })

  it('纯受控：无事件抛出', () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhQrcodeOptions(), { value: 'lh-ui' }, canvas)
    expect(inst.events).toEqual([])
  })
})
