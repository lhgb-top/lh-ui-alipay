/**
 * lh-signature 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 笔迹平滑（二次贝塞尔插值）、点重采样、快照（undo 栈）与重绘真源在
 * share core/signature（core 单测唯一一份在 share 仓）；这里测 alipay 端
 * 的视图状态映射（根类名 / 空态占位 / aria）、canvas 2d 绘制调度
 * （按 lh-qrcode / lh-circle-progress spec 的 mock 口径：mock canvas 节点
 * + 记录调用的 ctx）与触控 → 事件 → 方法全链路，含 disabled / guideline /
 * backgroundColor / 橡皮擦 / toDataURL 双路径与无画布降级。
 */
import { describe, expect, it, vi } from 'vitest'
import {
  createLhSignatureViewState,
  getSignatureAriaLabel,
  getSignatureClasses,
  getSignaturePlaceholder,
  resolveSignatureCanvasColors,
} from '../../src/components/lh-signature/logic'
import { createLhSignatureOptions } from '../../src/components/lh-signature/lh-signature'
import {
  LH_SIGNATURE_DEFAULTS,
  type LhSignatureProps,
} from '../../src/components/lh-signature/types'
import {
  LH_SIGNATURE_DEFAULTS as SHARE_DEFAULTS,
} from '@lh-ui/share/lib/core/signature/types'
import {
  isSnapshotEmpty,
  redrawSnapshot,
} from '@lh-ui/share/lib/core/signature/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhSignatureProps = { ...LH_SIGNATURE_DEFAULTS }

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  /** 笔迹快照（undo 栈；组件实例非响应式字段） */
  snapshot: { strokes: Array<{ points: Array<{ x: number; y: number }> }> }
  onTouchStart(e: unknown): void
  onTouchMove(e: unknown): void
  onTouchEnd(e: unknown): void
  toDataURL(type?: string, quality?: number): void
  clear(): void
  undo(): void
  isEmpty(): boolean
}

/** 记录调用的 mock canvas 2d 上下文（share draw* 消费） */
function createMockCtx() {
  const calls: string[] = []
  const record = (name: string) => (...args: unknown[]) =>
    calls.push(`${name}:${args.map((a) => String(a)).join(',')}`)
  const ctx: Record<string, unknown> = {
    clearRect: record('clearRect'),
    fillRect: record('fillRect'),
    scale: record('scale'),
    save: record('save'),
    restore: record('restore'),
    beginPath: record('beginPath'),
    moveTo: record('moveTo'),
    quadraticCurveTo: record('quadraticCurveTo'),
    lineTo: record('lineTo'),
    stroke: record('stroke'),
    setLineDash: record('setLineDash'),
    getImageData: () => ({ data: new Uint8ClampedArray(0) }),
    set fillStyle(v: unknown) {
      calls.push(`fillStyle:${v}`)
    },
    set strokeStyle(v: unknown) {
      calls.push(`strokeStyle:${v}`)
    },
    set lineWidth(v: unknown) {
      calls.push(`lineWidth:${v}`)
    },
    set lineCap(v: unknown) {
      calls.push(`lineCap:${v}`)
    },
    set lineJoin(v: unknown) {
      calls.push(`lineJoin:${v}`)
    },
    set globalCompositeOperation(v: unknown) {
      calls.push(`globalCompositeOperation:${v}`)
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
    toDataURL: (type?: string, quality?: number) =>
      `data:${type ?? 'image/png'};base64,xxxx${quality !== undefined ? `;q=${quality}` : ''}`,
    getContext: () => ctx,
  }
  return { node, ctx, calls }
}

/**
 * createSelectorQuery 的 mock（对齐 lh-qrcode spec 口径）：
 * fields 回调统一回 { node, size, rect }，同时服务 initCanvas（node + size）
 * 与 queryCanvasRect（rect + size）两条链路。
 */
function createFakeQuery(canvas: ReturnType<typeof createMockCanvas>) {
  return {
    select: (selector: string) => ({
      fields: (options: Record<string, unknown>, callback?: (res: unknown) => void) => {
        // selector 形态断言（组件以 #lh-signature-N 取节点）
        expect(selector.startsWith('#lh-signature-')).toBe(true)
        if (callback) {
          callback({ node: canvas.node, width: 300, height: 200, left: 10, top: 20 })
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
  } as unknown as FakeInstance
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

/** 微任务 + setTimeout 0 冲刷（落点测量 promise 与渲染合流队列） */
function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

/** 触控事件形态（touches / changedTouches） */
function touch(x: number, y: number, changed = false) {
  const point = { clientX: x, clientY: y }
  return changed ? { changedTouches: [point] } : { touches: [point] }
}

describe('lh-signature logic（视图状态映射）', () => {
  it('LH_SIGNATURE_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_SIGNATURE_DEFAULTS.lineWidth).toBe(SHARE_DEFAULTS.lineWidth)
    expect(LH_SIGNATURE_DEFAULTS.disabled).toBe(SHARE_DEFAULTS.disabled)
    expect(LH_SIGNATURE_DEFAULTS.guideline).toBe(SHARE_DEFAULTS.guideline)
    expect(LH_SIGNATURE_DEFAULTS.height).toBe(SHARE_DEFAULTS.height)
    expect(LH_SIGNATURE_DEFAULTS.eraser).toBe(SHARE_DEFAULTS.eraser)
    // 端上「未设置」哨兵（String 型 property 空串编码）
    expect(LH_SIGNATURE_DEFAULTS.penColor).toBe('')
    expect(LH_SIGNATURE_DEFAULTS.backgroundColor).toBe('')
  })

  it('默认视图状态：根类名 / 画布高度 / 空态占位 / aria', () => {
    const view = createLhSignatureViewState({ ...base }, true)
    expect(view.classes).toEqual(['lh-signature'])
    expect(view.canvasHeight).toBe(200)
    expect(view.ariaRole).toBe('img')
    expect(view.empty).toBe(true)
    expect(view.placeholder).toBe('请签名')
    expect(view.ariaLabel).toBe('签名画布，请签名')
  })

  it('视图状态：height 透传画布高度，有笔迹切非空态语义', () => {
    expect(createLhSignatureViewState({ ...base, height: 120 }, true).canvasHeight).toBe(120)
    expect(createLhSignatureViewState({ ...base, height: 320 }, false).ariaLabel).toBe(
      '签名画布，已签内容',
    )
  })

  it('类名：disabled / eraser 修饰（share styles 真源）', () => {
    expect(getSignatureClasses({ ...base, disabled: true })).toContain('lh-signature--disabled')
    expect(getSignatureClasses({ ...base, eraser: true })).toContain('lh-signature--eraser')
    expect(getSignatureClasses({ ...base, guideline: true })).toEqual(['lh-signature'])
  })

  it('canvas 取色兜底：未传笔色走与亮色令牌同源的常量，背景色留空（透明画布）', () => {
    const fallback = resolveSignatureCanvasColors({ ...base })
    expect(fallback.penColor).toBe('#1D2129')
    expect(fallback.backgroundColor).toBe('')
    const custom = resolveSignatureCanvasColors({ ...base, penColor: '#B23A3A', backgroundColor: '#F5F5F5' })
    expect(custom.penColor).toBe('#B23A3A')
    expect(custom.backgroundColor).toBe('#F5F5F5')
    // 空串视为未传（走兜底）
    expect(resolveSignatureCanvasColors({ ...base, penColor: '' }).penColor).toBe('#1D2129')
  })

  it('空态文案 / aria 兜底（语言包通路，share 补键后自动生效）', () => {
    expect(getSignaturePlaceholder()).toBe('请签名')
    expect(getSignatureAriaLabel(true)).toBe('签名画布，请签名')
    expect(getSignatureAriaLabel(false)).toBe('签名画布，已签内容')
  })
})

describe('lh-signature Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhSignatureOptions().properties as Record<string, { value?: unknown }>
    expect(props['pen-color']?.value).toBe('')
    expect(props['line-width']?.value).toBe(3)
    expect(props['background-color']?.value).toBe('')
    expect(props.disabled?.value).toBe(false)
    expect(props.guideline?.value).toBe(false)
    expect(props.height?.value).toBe(200)
    expect(props.eraser?.value).toBe(false)
  })

  it('attached 产出首屏视图数据（空态占位 + canvasId），ready 完成画布初始化', () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    expect(inst.data.classes).toEqual(['lh-signature'])
    expect(String(inst.data.canvasId)).toMatch(/^lh-signature-\d+$/)
    expect(inst.data.empty).toBe(true)
    expect(inst.data.placeholder).toBe('请签名')
    // canvas 后备存储按 dpr=1 对齐（测量宽 300 × 高 200）
    expect(canvas.node.width).toBe(300)
    expect(canvas.node.height).toBe(200)
    // 空画布：清屏已执行，无背景填充无笔迹
    expect(canvas.calls).toContain('clearRect:0,0,300,200')
    expect(canvas.calls.filter((c) => c.startsWith('fillRect:'))).toHaveLength(0)
    expect(canvas.calls.filter((c) => c === 'stroke:')).toHaveLength(0)
  })

  it('无 canvas 环境（createSelectorQuery 缺失）静默降级，视图层不崩', () => {
    const inst = mount(createLhSignatureOptions(), {})
    expect(inst.data.classes).toEqual(['lh-signature'])
    expect(inst.data.placeholder).toBe('请签名')
    expect(inst.data.empty).toBe(true)
  })

  it('绘制序列：start → signing ×2 → end，增量平滑 + 收笔整笔重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhSignatureOptions()
    const inst = mount(options, {}, canvas)
    // 落点（page 坐标 110/130；画布 rect left=10 top=20 → 画布坐标 100/110）
    inst.onTouchStart(touch(110, 130))
    await flush()
    expect(inst.events).toEqual([{ name: 'start', detail: { x: 100, y: 110 } }])
    // 空态占位立即隐藏
    expect(inst.data.empty).toBe(false)
    // 移动两帧：signing 事件 + drawSmoothSegment 增量段（每段一次 stroke）
    inst.onTouchMove(touch(120, 140))
    expect(inst.events[inst.events.length - 1]).toMatchObject({ name: 'signing', detail: { x: 110, y: 120 } })
    inst.onTouchMove(touch(130, 150))
    expect(inst.events[inst.events.length - 1]).toMatchObject({ name: 'signing', detail: { x: 120, y: 130 } })
    expect(canvas.calls.filter((c) => c === 'stroke:')).toHaveLength(2)
    // 收笔：end 事件 + 整笔 drawStroke 重绘补尾（新增 1 次 stroke）
    inst.onTouchEnd(touch(140, 160, true))
    expect(inst.events[inst.events.length - 1]).toMatchObject({ name: 'end', detail: {} })
    expect(canvas.calls.filter((c) => c === 'stroke:')).toHaveLength(3)
    // 笔迹入快照（share pushStroke 不可变口径）
    expect(inst.snapshot.strokes).toHaveLength(1)
    expect(inst.snapshot.strokes[0].points).toHaveLength(4)
    // 增量段从画布坐标 100,110 出发（贝塞尔控制点 = 前一点）
    expect(canvas.calls).toContain('moveTo:100,110')
    expect(canvas.calls).toContain('quadraticCurveTo:110,120,115,125')
  })

  it('收笔点并入笔迹（changedTouches 坐标也换算到画布系）', async () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    inst.onTouchStart(touch(110, 130))
    await flush()
    inst.onTouchEnd(touch(160, 190, true))
    expect(inst.snapshot.strokes[0].points).toHaveLength(2)
    // 收笔点 page 160/190 → 画布坐标 150/170
    expect(inst.snapshot.strokes[0].points[1]).toMatchObject({ x: 150, y: 170 })
    // 整笔重绘：两笔点直连（share drawStroke 真源，无中点插值段）
    expect(canvas.calls).toContain('lineTo:150,170')
    expect(canvas.calls).toContain('stroke:')
  })

  it('undo：两笔后撤销一笔（快照出栈 + 全量重绘），撤到空恢复占位', async () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    for (const startX of [110, 210]) {
      inst.onTouchStart(touch(startX, 130))
      await flush()
      inst.onTouchEnd(touch(startX + 30, 160, true))
    }
    
    expect(inst.snapshot.strokes).toHaveLength(2)
    expect(inst.isEmpty()).toBe(false)
    // 撤销一笔：快照出栈（share undoStroke）+ redrawSnapshot 全量重绘
    inst.undo()
    expect(inst.snapshot.strokes).toHaveLength(1)
    expect(inst.data.empty).toBe(false)
    // 再撤销：快照空，清屏 + 占位回归
    inst.undo()
    expect(inst.snapshot.strokes).toHaveLength(0)
    expect(inst.data.empty).toBe(true)
    expect(inst.data.ariaLabel).toBe('签名画布，请签名')
    // 空快照再 undo 不崩（边界）
    inst.undo()
    expect(inst.snapshot.strokes).toHaveLength(0)
  })

  it('clear：快照清零 + 基底重绘（清屏），占位回归', async () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    inst.onTouchStart(touch(110, 130))
    await flush()
    inst.onTouchEnd(touch(140, 160, true))
    expect(inst.isEmpty()).toBe(false)
    inst.clear()
    
    expect(inst.snapshot.strokes).toHaveLength(0)
    expect(inst.isEmpty()).toBe(true)
    expect(inst.data.empty).toBe(true)
    // 清屏执行（drawBase 走 share redrawSnapshot 空快照分支）
    const clears = canvas.calls.filter((c) => c.startsWith('clearRect:'))
    expect(clears.length).toBeGreaterThan(1)
    expect(inst.events.filter((e) => e.name !== 'start' && e.name !== 'end')).toEqual([])
  })

  it('isEmpty：初始空；绘制中 / 绘制后非空', async () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    expect(inst.isEmpty()).toBe(true)
    inst.onTouchStart(touch(110, 130))
    await flush()
    expect(inst.isEmpty()).toBe(false)
  })

  it('disabled：落笔无 start 事件、无绘制调用', async () => {
    const canvas = createMockCanvas()
    const options = createLhSignatureOptions()
    const inst = mount(options, { disabled: true }, canvas)
    inst.onTouchStart(touch(110, 130))
    await flush()
    expect(inst.events).toEqual([])
    expect(canvas.calls.filter((c) => c === 'stroke:')).toHaveLength(0)
    // observers 联动 disabled 变化：视图类名带 --disabled
    patchProps(inst, options, { disabled: true })
    await flush()
    expect(inst.data.classes).toContain('lh-signature--disabled')
  })

  it('guideline：true 时绘制基准辅助线（share drawSignatureGuideline 真源）', async () => {
    const canvas = createMockCanvas()
    const options = createLhSignatureOptions()
    const inst = mount(options, { guideline: true }, canvas)
    await flush()
    // y = height * 0.66 = 132，虚线 6/6，横跨画布宽 300
    expect(canvas.calls).toContain('setLineDash:6,6')
    expect(canvas.calls).toContain('moveTo:0,132')
    expect(canvas.calls).toContain('lineTo:300,132')
    // observers 联动：guideline 由开到关，重绘后不再出现辅助线（计数不增）
    const before = canvas.calls.filter((c) => c === 'setLineDash:6,6').length
    patchProps(inst, options, { guideline: false })
    await flush()
    expect(canvas.calls.filter((c) => c.startsWith('clearRect:')).length).toBeGreaterThan(1)
    expect(canvas.calls.filter((c) => c === 'setLineDash:6,6').length).toBe(before)
  })

  it('background-color：基底填充背景整块（fillStyle + fillRect）', async () => {
    const canvas = createMockCanvas()
    const options = createLhSignatureOptions()
    const inst = mount(options, { 'background-color': '#F5F5F5' }, canvas)
    expect(canvas.calls).toContain('fillStyle:#F5F5F5')
    expect(canvas.calls).toContain('fillRect:0,0,300,200')
    // observers 联动：背景色变化重绘
    patchProps(inst, options, { 'background-color': '#EFF2F5' })
    await flush()
    expect(canvas.calls).toContain('fillStyle:#EFF2F5')
  })

  it('pen-color / line-width 透传到 canvas 绘制（取色兜底 + 线宽）', async () => {
    const canvas = createMockCanvas()
    const options = createLhSignatureOptions()
    const inst = mount(options, { 'pen-color': '#B23A3A', 'line-width': 6 }, canvas)
    inst.onTouchStart(touch(110, 130))
    await flush()
    inst.onTouchMove(touch(120, 140))
    expect(canvas.calls).toContain('strokeStyle:#B23A3A')
    expect(canvas.calls).toContain('lineWidth:6')
    expect(canvas.calls).toContain('lineCap:round')
    expect(canvas.calls).toContain('lineJoin:round')
    // 未传笔色时走兜底常量
    const plain = mount(options, {}, canvas)
    plain.onTouchStart(touch(110, 130))
    await flush()
    plain.onTouchMove(touch(120, 140))
    expect(canvas.calls).toContain('strokeStyle:#1D2129')
    expect(canvas.calls).toContain('lineWidth:3')
  })

  it('eraser：绘制合成模式切 destination-out（擦除路径）', async () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), { eraser: true }, canvas)
    inst.onTouchStart(touch(110, 130))
    await flush()
    inst.onTouchMove(touch(120, 140))
    expect(canvas.calls).toContain('globalCompositeOperation:destination-out')
    // 非 eraser 走正常墨色合成
    const ink = mount(createLhSignatureOptions(), {}, canvas)
    ink.onTouchStart(touch(110, 130))
    await flush()
    ink.onTouchMove(touch(120, 140))
    expect(canvas.calls).toContain('globalCompositeOperation:source-over')
  })

  it('toDataURL：字符串返回值 → export 事件回传 url（type / quality 透传）', async () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    inst.toDataURL()
    expect(inst.events).toEqual([
      { name: 'export', detail: { url: 'data:image/png;base64,xxxx', type: 'image/png' } },
    ])
    inst.toDataURL('image/jpeg', 0.8)
    expect(inst.events[inst.events.length - 1]).toMatchObject({
      name: 'export',
      detail: { url: 'data:image/jpeg;base64,xxxx;q=0.8', type: 'image/jpeg' },
    })
  })

  it('toDataURL：Promise 返回值 → 异步 export（双路径兼容，端差异登记）', async () => {
    const canvas = createMockCanvas()
    // 改造 mock：toDataURL 返回 Promise（部分端能力形态）
    ;(canvas.node as { toDataURL?: unknown }).toDataURL = (type?: string) =>
      Promise.resolve(`data:${type ?? 'image/png'};base64,promise-url`)
    const inst = mount(createLhSignatureOptions(), {}, canvas)
    inst.toDataURL()
    expect(inst.events).toEqual([])
    await flush()
    expect(inst.events).toEqual([
      { name: 'export', detail: { url: 'data:image/png;base64,promise-url', type: 'image/png' } },
    ])
  })

  it('toDataURL：画布未初始化 / toDataURL 不可用时静默告警兜底', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const inst = mount(createLhSignatureOptions(), {}) // 无 createSelectorQuery → 无画布
    inst.toDataURL()
    expect(inst.events).toEqual([])
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('observers 联动：height 变化重建画布后备存储后重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhSignatureOptions()
    const inst = mount(options, {}, canvas)
    expect(canvas.node.height).toBe(200)
    patchProps(inst, options, { height: 300 })
    await flush()
    expect(inst.data.canvasHeight).toBe(300)
    expect(canvas.node.height).toBe(300)
    // 重建后空画布重绘（清屏到新尺寸）
    expect(canvas.calls).toContain('clearRect:0,0,300,300')
  })

  it('纯函数直测：redrawSnapshot 空快照 = 清屏 + 背景 + 辅助线（与组件 drawBase 同源）', () => {
    const { ctx, calls } = createMockCtx()
    redrawSnapshot(ctx as never, 300, 200, { strokes: [] }, {
      lineWidth: 3,
      color: '#1D2129',
      backgroundColor: '#FFFFFF',
      guideline: true,
    })
    expect(calls).toContain('clearRect:0,0,300,200')
    expect(calls).toContain('fillStyle:#FFFFFF')
    expect(calls).toContain('fillRect:0,0,300,200')
    expect(calls).toContain('setLineDash:6,6')
    expect(isSnapshotEmpty({ strokes: [] })).toBe(true)
    expect(isSnapshotEmpty({ strokes: [{ points: [{ x: 0, y: 0 }] }] })).toBe(false)
  })
})
