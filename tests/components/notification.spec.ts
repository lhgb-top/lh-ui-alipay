/**
 * lh-notification 逻辑层单测（share core notification 契约的端侧包装）
 *
 * 本批 notification 是 visible 驱动的单条通知组件（不做挂载点服务），
 * 单测覆盖 share 类名 / 图标 / 角色 / 四角定位 / 默认时长契约；
 * 另覆盖堆叠队列模式（stack prop）的测量喂入链：
 * heights → resolveNotificationStackOffsets（share computeStackOffsets 真源）
 * → 偏移样式，含测量失败回退等高估算分支。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_NOTIFICATION_DEFAULTS,
  LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT,
  buildEstimatedNotificationHeights,
  buildStackCards,
  getCardClasses,
  getContainerClasses,
  getContainerStyleText,
  getNotificationIcon,
  getNotificationRoleText,
  getStackItemStyleText,
  isStackMode,
  isValidNotificationHeights,
  resolveNotificationStackOffsets,
} from '../../src/components/lh-notification/logic'
import type { LhNotificationProps } from '../../src/components/lh-notification/logic'
import {
  LH_NOTIFICATION_DURATION_DEFAULT,
  LH_NOTIFICATION_GAP_DEFAULT,
} from '@lh-ui/share/lib/core/notification/logic'

const base: LhNotificationProps = { ...LH_NOTIFICATION_DEFAULTS }

describe('lh-notification logic 默认值', () => {
  it('默认值与 LH_NOTIFICATION_DEFAULTS 一致（duration 走 share 常量）', () => {
    expect(LH_NOTIFICATION_DEFAULTS.visible).toBe(false)
    expect(LH_NOTIFICATION_DEFAULTS.type).toBe('info')
    expect(LH_NOTIFICATION_DEFAULTS.duration).toBe(LH_NOTIFICATION_DURATION_DEFAULT)
    expect(LH_NOTIFICATION_DURATION_DEFAULT).toBe(4500)
    expect(LH_NOTIFICATION_DEFAULTS.position).toBe('top-right')
    expect(LH_NOTIFICATION_DEFAULTS.showClose).toBe(true)
  })

  it('duraton=0 语义合法（不自动关，与 message 服务语义一致）', () => {
    expect(LH_NOTIFICATION_DEFAULTS.duration).toBeGreaterThan(0)
  })
})

describe('lh-notification logic 类名与语义', () => {
  it('卡片类名含语义修饰 + closable（share getNotificationClassNames 真源）', () => {
    expect(getCardClasses(base)).toContain('lh-notification__item')
    expect(getCardClasses(base)).toContain('lh-notification__item--info')
    expect(getCardClasses(base)).toContain('lh-notification__item--closable')
    expect(getCardClasses({ ...base, showClose: false })).not.toContain('lh-notification__item--closable')
    expect(getCardClasses({ ...base, type: 'success' })).toContain('lh-notification__item--success')
    expect(getCardClasses({ ...base, type: 'warning' })).toContain('lh-notification__item--warning')
    expect(getCardClasses({ ...base, type: 'danger' })).toContain('lh-notification__item--danger')
  })

  it('位置容器类名 --{{position}}（share BEM）', () => {
    expect(getContainerClasses(base)).toEqual(['lh-notification', 'lh-notification--top-right'])
    expect(getContainerClasses({ ...base, position: 'bottom-left' })).toContain('lh-notification--bottom-left')
    expect(getContainerClasses({ ...base, position: 'top-left' })).toContain('lh-notification--top-left')
    expect(getContainerClasses({ ...base, position: 'bottom-right' })).toContain('lh-notification--bottom-right')
  })

  it('语义图标名映射（share getNotificationIconName 真源）', () => {
    expect(getNotificationIcon({ ...base, type: 'info' })).toBe('info')
    expect(getNotificationIcon({ ...base, type: 'success' })).toBe('check')
    expect(getNotificationIcon({ ...base, type: 'warning' })).toBe('warning')
    expect(getNotificationIcon({ ...base, type: 'danger' })).toBe('error')
  })

  it('live region 角色：warning/danger → alert，info/success → status', () => {
    expect(getNotificationRoleText({ ...base, type: 'info' })).toBe('status')
    expect(getNotificationRoleText({ ...base, type: 'success' })).toBe('status')
    expect(getNotificationRoleText({ ...base, type: 'warning' })).toBe('alert')
    expect(getNotificationRoleText({ ...base, type: 'danger' })).toBe('alert')
  })
})

describe('lh-notification logic 四角定位', () => {
  it('贴顶位置输出 top（share isTopPosition 真源）', () => {
    expect(getContainerStyleText({ ...base, position: 'top-right' })).toContain('top: 16px')
    expect(getContainerStyleText({ ...base, position: 'top-left' })).toContain('top: 16px')
    expect(getContainerStyleText({ ...base, position: 'top-right' })).not.toContain('bottom')
  })

  it('贴底位置输出 bottom', () => {
    expect(getContainerStyleText({ ...base, position: 'bottom-right' })).toContain('bottom: 16px')
    expect(getContainerStyleText({ ...base, position: 'bottom-left' })).toContain('bottom: 16px')
  })

  it('左右贴边（share isRightPosition 真源）', () => {
    expect(getContainerStyleText({ ...base, position: 'top-right' })).toContain('right: 16px')
    expect(getContainerStyleText({ ...base, position: 'bottom-left' })).toContain('left: 16px')
  })

  it('z-index 优先级：props > 全局配置', () => {
    expect(getContainerStyleText({ ...base, zIndex: 3000 })).toContain('z-index: 3000')
  })

  it('样式输出为字符串（可直接喂 setData）', () => {
    expect(typeof getContainerStyleText(base)).toBe('string')
    expect(getContainerStyleText(base)).toContain('position: fixed')
  })
})

describe('lh-notification logic 堆叠队列模式（stack prop 测量链）', () => {
  it('模式开关：stack 非空数组开启，默认空数组为单卡模式（零破坏）', () => {
    expect(isStackMode(base)).toBe(false)
    expect(LH_NOTIFICATION_DEFAULTS.stack).toEqual([])
    expect(
      isStackMode({ ...base, stack: [{ title: '第一条' }, { title: '第二条' }] }),
    ).toBe(true)
    expect(isStackMode({ ...base, stack: [] })).toBe(false)
  })

  it('测量 heights→偏移：share computeStackOffsets 真源逐条累加（gap 默认 16）', () => {
    expect(LH_NOTIFICATION_GAP_DEFAULT).toBe(16)
    // 贴边首条恒 0，后续 = 前面各条高度之和 + 间距累加
    expect(resolveNotificationStackOffsets([80, 60, 40], 3)).toEqual([0, 96, 172])
    expect(resolveNotificationStackOffsets([64], 1)).toEqual([0])
    // gap 可自定义（share computeStackOffsets 第二参透传）
    expect(resolveNotificationStackOffsets([80, 60], 2, 8)).toEqual([0, 88])
  })

  it('测量合法校验：长度一致 + 全为有限正数（isValidNotificationHeights）', () => {
    expect(isValidNotificationHeights([80, 60], 2)).toBe(true)
    expect(isValidNotificationHeights(null, 2)).toBe(false)
    expect(isValidNotificationHeights(undefined, 2)).toBe(false)
    expect(isValidNotificationHeights([80], 2)).toBe(false)
    expect(isValidNotificationHeights([80, 60, 40], 2)).toBe(false)
    expect(isValidNotificationHeights([80, Number.NaN], 2)).toBe(false)
    expect(isValidNotificationHeights([80, 0], 2)).toBe(false)
    expect(isValidNotificationHeights([80, -1], 2)).toBe(false)
    expect(isValidNotificationHeights([80, '60'], 2)).toBe(false)
  })

  it('回退分支：null / 长度不匹配 / 非有限卡高 → 等高估算偏移（LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT）', () => {
    expect(LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT).toBeGreaterThan(0)
    expect(buildEstimatedNotificationHeights(3)).toEqual([
      LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT,
      LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT,
      LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT,
    ])
    // null / undefined / 长度不匹配 / 非有限 → 估算（3 条 × 64 + 16 间距）
    const estimated = [0, LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT + 16, (LH_NOTIFICATION_ESTIMATED_ITEM_HEIGHT + 16) * 2]
    expect(resolveNotificationStackOffsets(null, 3)).toEqual(estimated)
    expect(resolveNotificationStackOffsets(undefined, 3)).toEqual(estimated)
    expect(resolveNotificationStackOffsets([80], 3)).toEqual(estimated)
    expect(resolveNotificationStackOffsets([80, Number.NaN, 40], 3)).toEqual(estimated)
    // itemCount=0 无偏移
    expect(resolveNotificationStackOffsets(null, 0)).toEqual([])
  })

  it('偏移样式：贴顶 translateY(+offset) 向下铺，贴底 translateY(-offset) 向上铺', () => {
    // 贴顶（绝对定位锚 top:0）+ 正向偏移
    const top = getStackItemStyleText(96, 'top-right')
    expect(top).toContain('position: absolute')
    expect(top).toContain('top: 0')
    expect(top).toContain('translateY(96px)')
    // 贴底（绝对定位锚 bottom:0）+ 反向偏移
    const bottom = getStackItemStyleText(96, 'bottom-left')
    expect(bottom).toContain('bottom: 0')
    expect(bottom).toContain('translateY(-96px)')
    // 贴边首条 offset=0：无 transform（样式串最短）
    expect(getStackItemStyleText(0, 'top-right')).not.toContain('transform')
    expect(getStackItemStyleText(0, 'bottom-right')).not.toContain('transform')
    // 非有限偏移守卫为 0
    expect(getStackItemStyleText(Number.NaN, 'top-right')).not.toContain('transform')
  })

  it('buildStackCards：逐条派生类名 / 图标 / 角色 / 偏移样式，可直接喂 setData', () => {
    const props: LhNotificationProps = {
      ...base,
      stack: [
        { type: 'success', title: '成功', message: '第一条' },
        { title: '默认语义回退', message: '第二条' },
      ],
    }
    const offsets = resolveNotificationStackOffsets([80, 60], 2)
    const cards = buildStackCards(props, offsets)
    expect(cards).toHaveLength(2)
    expect(cards[0].key).toBe('0')
    expect(cards[0].title).toBe('成功')
    expect(cards[0].classes).toContain('lh-notification__item--success')
    expect(cards[0].iconName).toBe('check')
    expect(cards[0].role).toBe('status')
    expect(cards[0].style).toContain('position: absolute')
    // 缺省字段回退 props 同名值（type=info / showClose=true）
    expect(cards[1].classes).toContain('lh-notification__item--info')
    expect(cards[1].iconName).toBe('info')
    expect(cards[1].showClose).toBe(true)
    expect(cards[1].style).toContain(`translateY(${80 + LH_NOTIFICATION_GAP_DEFAULT}px)`)
    // offsets 缺项守卫（脏数据不产 NaN 样式）
    const guarded = buildStackCards(props, [])
    expect(guarded[0].style).not.toContain('NaN')
    // 纯数据形态：无函数 / 无 Date
    cards.forEach((card) => {
      expect(typeof card.title).toBe('string')
      expect(typeof card.classes).toBe('string')
      expect(typeof card.style).toBe('string')
      expect(typeof card.showClose).toBe('boolean')
    })
  })
})
