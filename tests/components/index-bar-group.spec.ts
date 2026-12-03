/**
 * lh-index-bar-group 单测：锚点 id 派生与 properties 默认值
 */
import { describe, expect, it } from 'vitest'
import { buildAnchorId } from '../../src/components/lh-index-bar-group/logic'
import { createLhIndexBarGroupOptions } from '../../src/components/lh-index-bar-group/lh-index-bar-group'
import { LH_INDEX_BAR_GROUP_DEFAULTS } from '../../src/components/lh-index-bar-group/types'

describe('lh-index-bar-group logic', () => {
  it('锚点 id 前缀与父级 anchorIdOf 同口径', () => {
    expect(buildAnchorId('A')).toBe('lh-index-anchor-A')
    expect(buildAnchorId('Z')).toBe('lh-index-anchor-Z')
  })

  it('默认值与 LH_INDEX_BAR_GROUP_DEFAULTS 一致', () => {
    expect(LH_INDEX_BAR_GROUP_DEFAULTS.index).toBe('')
  })

  it('properties 默认值（index 空串）与 data 视图状态', () => {
    const props = createLhIndexBarGroupOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(props.index?.value).toBe('')
    const data = createLhIndexBarGroupOptions().data as Record<string, unknown>
    expect(data.anchorId).toBe('')
  })
})
