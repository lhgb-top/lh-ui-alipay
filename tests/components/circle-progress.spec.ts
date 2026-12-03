/**
 * lh-circle-progress 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 几何换算 / 颜色归一 / 文案 / aria 真源在 share core/circle-progress
 * （core 单测唯一一份在 share 仓）；这里测 alipay 端的视图状态映射
 * （类名 / 文案 / aria / 画布尺寸预算）、canvas 2d 绘制调度（按 lh-chart
 * spec 的 mock 口径：mock canvas 节点 + 记录调用的 ctx）与 properties /
 * observers 调度。
 */
import { describe, expect, it } from 'vitest'
import {
  createLhCircleProgressViewState,
  resolveCircleCanvasColors,
} from '../../src/components/lh-circle-progress/logic'
import { createLhCircleProgressOptions } from '../../src/components/lh-circle-progress/lh-circle-progress'
import {
  LH_CIRCLE_PROGRESS_DEFAULTS,
  type LhCircleProgressProps,
} from '../../src/components/lh-circle-progress/types'
import { LH_CIRCLE_PROGRESS_DEFAULTS as SHARE_DEFAULTS } from '@lh-ui/share/lib/core/circle-progress/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhCircleProgressProps = { ...LH_CIRCLE_PROGRESS_DEFAULTS }

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
}

/** 记录调用的 mock canvas 2d 上下文（drawCircleTrack / drawCircleArc 消费） */
function createMockCtx() {
  const calls: string[] = []
  const record = (name: string) => (...args: unknown[]) =>
    calls.push(`${name}:${args.map((a) => String(a)).join(',')}`)
  const ctx: Record<string, unknown> = {
    save: record('save'),
    restore: record('restore'),
    beginPath: record('beginPath'),
    closePath: record('closePath'),
    moveTo: record('moveTo'),
    lineTo: record('lineTo'),
    arc: record('arc'),
    fill: record('fill'),
    stroke: record('stroke'),
    clearRect: record('clearRect'),
    scale: record('scale'),
    createLinearGradient: (...args: unknown[]) => {
      calls.push(`createLinearGradient:${args.map((a) => String(a)).join(',')}`)
      return { addColorStop: record('addColorStop') }
    },
    set lineWidth(v: unknown) {
      calls.push(`lineWidth:${v}`)
    },
    set lineCap(v: unknown) {
      calls.push(`lineCap:${v}`)
    },
    set strokeStyle(v: unknown) {
      // 渐变对象记录为 gradient 标记（createLinearGradient 产物）
      calls.push(`strokeStyle:${typeof v === 'string' ? v : 'gradient'}`)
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

/** createSelectorQuery 的 mock（对齐 lh-chart spec 口径：select → fields → exec） */
function createFakeQuery(canvas: ReturnType<typeof createMockCanvas>) {
  return {
    select: (selector: string) => ({
      fields: (options: Record<string, unknown>, callback?: (res: unknown) => void) => {
        // selector 形态断言（组件以 #lh-circle-progress-N 取节点）
        expect(selector.startsWith('#lh-circle-progress-')).toBe(true)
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

describe('lh-circle-progress logic（视图状态映射）', () => {
  it('LH_CIRCLE_PROGRESS_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.size).toBe(SHARE_DEFAULTS.size)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth).toBe(SHARE_DEFAULTS.strokeWidth)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.clockwise).toBe(SHARE_DEFAULTS.clockwise)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.startAngle).toBe(SHARE_DEFAULTS.startAngle)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.showText).toBe(SHARE_DEFAULTS.showText)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.linecap).toBe(SHARE_DEFAULTS.linecap)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.size).toBe(120)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth).toBe(6)
    expect(LH_CIRCLE_PROGRESS_DEFAULTS.linecap).toBe('round')
  })

  it('默认视图状态：类名 / 文案 / 画布尺寸 / aria', () => {
    const view = createLhCircleProgressViewState({ ...base, modelValue: 42 })
    expect(view.classes).toEqual(['lh-circle-progress'])
    expect(view.text).toBe('42%')
    expect(view.showText).toBe(true)
    expect(view.canvasSize).toBe(120)
    expect(view.ariaRole).toBe('progressbar')
    expect(view.ariaValueNow).toBe(42)
    expect(view.ariaValueMin).toBe(0)
    expect(view.ariaValueMax).toBe(100)
    expect(view.ariaLabel).toBe('')
  })

  it('钳制：超出 0-100 区间收敛到边界（文案与 aria 同源）', () => {
    const over = createLhCircleProgressViewState({ ...base, modelValue: 150 })
    expect(over.text).toBe('100%')
    expect(over.ariaValueNow).toBe(100)
    const under = createLhCircleProgressViewState({ ...base, modelValue: -20 })
    expect(under.text).toBe('0%')
    expect(under.ariaValueNow).toBe(0)
  })

  it('渐变归一：color 数组透传到 canvas 用色，空色 / 单色收敛', () => {
    const gradient = resolveCircleCanvasColors({ ...base, color: ['#2B4C7C', '#C4A35A'] })
    expect(gradient.arc).toEqual(['#2B4C7C', '#C4A35A'])
    expect(gradient.track).toBe('#EDE8E0')
    const single = resolveCircleCanvasColors({ ...base, color: '#B23A3A' })
    expect(single.arc).toEqual(['#B23A3A'])
    const empty = resolveCircleCanvasColors({ ...base })
    expect(empty.arc).toEqual(['#2B4C7C'])
    expect(empty.track).toBe('#EDE8E0')
    const dirty = resolveCircleCanvasColors({ ...base, color: ['', '  ', '#5B8C5A'] })
    expect(dirty.arc).toEqual(['#5B8C5A'])
    const customTrack = resolveCircleCanvasColors({ ...base, trackColor: '#EEE9E2' })
    expect(customTrack.track).toBe('#EEE9E2')
  })

  it('show-text=false：根类名追加 --no-text，视图层关闭文案', () => {
    const view = createLhCircleProgressViewState({ ...base, showText: false })
    expect(view.classes).toEqual(['lh-circle-progress', 'lh-circle-progress--no-text'])
    expect(view.showText).toBe(false)
  })

  it('size 透传到画布尺寸（canvas 内联宽高基准）', () => {
    const view = createLhCircleProgressViewState({ ...base, size: 80 })
    expect(view.canvasSize).toBe(80)
  })

  it('aria：label 自定义可达名称，未传时由值域属性承载语义', () => {
    const labeled = createLhCircleProgressViewState({ ...base, label: '上传进度' })
    expect(labeled.ariaLabel).toBe('上传进度')
    const unlabeled = createLhCircleProgressViewState({ ...base })
    expect(unlabeled.ariaLabel).toBe('')
    expect(unlabeled.ariaValueNow).toBe(0)
  })
})

describe('lh-circle-progress Component 调度模拟', () => {
  it('properties 默认值与契约一致（含 format 占位 null）', () => {
    const props = createLhCircleProgressOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(props['model-value']?.value).toBe(0)
    expect(props.size?.value).toBe(120)
    expect(props['stroke-width']?.value).toBe(6)
    expect(props.color?.value).toBe('')
    expect(props['track-color']?.value).toBe('')
    expect(props.clockwise?.value).toBe(true)
    expect(props['start-angle']?.value).toBe(0)
    expect(props['show-text']?.value).toBe(true)
    expect(props.format?.value).toBe(null)
    expect(props.linecap?.value).toBe('round')
    expect(props.label?.value).toBe('')
  })

  it('attached 产出首屏视图数据，ready 完成首绘（轨道 + 进度弧）', () => {
    const canvas = createMockCanvas()
    const inst = mount(
      createLhCircleProgressOptions(),
      { 'model-value': 60 },
      canvas,
    )
    const data = inst.data
    expect(data.classes).toEqual(['lh-circle-progress'])
    expect(data.text).toBe('60%')
    expect(data.canvasSize).toBe(120)
    expect(data.ariaValueNow).toBe(60)
    // canvas 后备存储按 dpr=1 对齐（vitest 环境无 my 全局）
    expect(canvas.node.width).toBe(120)
    expect(canvas.node.height).toBe(120)
    // 先轨道（整圈）后进度弧：两次 stroke，线宽 = 描边宽度
    expect(canvas.calls.filter((c) => c.startsWith('stroke:'))).toHaveLength(2)
    expect(canvas.calls).toContain('lineWidth:6')
    expect(canvas.calls).toContain('lineCap:round')
    expect(canvas.calls).toContain('strokeStyle:#EDE8E0')
    expect(canvas.calls).toContain('strokeStyle:#2B4C7C')
  })

  it('无 canvas 环境（createSelectorQuery 缺失）静默降级，视图层不崩', () => {
    const inst = mount(createLhCircleProgressOptions(), { 'model-value': 30 })
    expect(inst.data.text).toBe('30%')
    expect(inst.data.classes).toEqual(['lh-circle-progress'])
  })

  it('渐变色：arc 以 createLinearGradient + addColorStop 绘制', () => {
    const canvas = createMockCanvas()
    const inst = mount(
      createLhCircleProgressOptions(),
      { 'model-value': 70, color: ['#2B4C7C', '#C4A35A'] },
      canvas,
    )
    expect(inst.data.text).toBe('70%')
    expect(canvas.calls).toContain('createLinearGradient:0,0,120,120')
    expect(canvas.calls).toContain('strokeStyle:gradient')
    expect(canvas.calls).toContain('addColorStop:0,#2B4C7C')
    expect(canvas.calls).toContain('addColorStop:1,#C4A35A')
  })

  it('observers 联动：model-value 变化重算文案并重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 20 }, canvas)
    expect(inst.data.text).toBe('20%')
    patchProps(inst, options, { 'model-value': 85 })
    await flush()
    expect(inst.data.text).toBe('85%')
    expect(inst.data.ariaValueNow).toBe(85)
    // 重绘：轨道 stroke 在首绘之后再次出现（累计 4 次 stroke）
    expect(canvas.calls.filter((c) => c.startsWith('stroke:'))).toHaveLength(4)
  })

  it('observers 联动：钳制后的值落到视图与绘制（150 → 100%）', async () => {
    const canvas = createMockCanvas()
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 40 }, canvas)
    patchProps(inst, options, { 'model-value': 150 })
    await flush()
    expect(inst.data.text).toBe('100%')
    expect(inst.data.ariaValueNow).toBe(100)
  })

  it('observers 联动：show-text=false 关闭文案并追加 --no-text', async () => {
    const canvas = createMockCanvas()
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 50 }, canvas)
    expect(inst.data.classes).not.toContain('lh-circle-progress--no-text')
    patchProps(inst, options, { 'show-text': false })
    await flush()
    expect(inst.data.classes).toEqual([
      'lh-circle-progress',
      'lh-circle-progress--no-text',
    ])
    expect(inst.data.showText).toBe(false)
  })

  it('observers 联动：size 变化重建画布后备存储后重绘', async () => {
    const canvas = createMockCanvas()
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 50 }, canvas)
    expect(canvas.node.width).toBe(120)
    patchProps(inst, options, { size: 80 })
    await flush()
    expect(inst.data.canvasSize).toBe(80)
    expect(canvas.node.width).toBe(80)
    expect(canvas.node.height).toBe(80)
    // 重建后重绘：累计 4 次 stroke（首次 2 + 重建 2）
    expect(canvas.calls.filter((c) => c.startsWith('stroke:'))).toHaveLength(4)
  })

  it('observers 联动：label 变化更新 aria 可达名称', async () => {
    const canvas = createMockCanvas()
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 50 }, canvas)
    expect(inst.data.ariaLabel).toBe('')
    patchProps(inst, options, { label: '下载进度' })
    await flush()
    expect(inst.data.ariaLabel).toBe('下载进度')
  })

  it('observers 联动：自定义颜色 / 轨道色落到 canvas 绘制', async () => {
    const canvas = createMockCanvas()
    const options = createLhCircleProgressOptions()
    const inst = mount(options, { 'model-value': 50 }, canvas)
    patchProps(inst, options, {
      color: '#B23A3A',
      'track-color': '#EEE9E2',
    })
    await flush()
    expect(inst.data.text).toBe('50%')
    expect(canvas.calls).toContain('strokeStyle:#B23A3A')
    expect(canvas.calls).toContain('strokeStyle:#EEE9E2')
  })

  it('纯受控：无事件抛出', () => {
    const canvas = createMockCanvas()
    const inst = mount(createLhCircleProgressOptions(), { 'model-value': 50 }, canvas)
    expect(inst.events).toEqual([])
  })
})
