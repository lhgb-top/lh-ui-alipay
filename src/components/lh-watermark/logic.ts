/**
 * lh-watermark 组件逻辑胶水（引 share core/watermark 纯函数）
 *
 * CSS 网格平铺形态：渲染判定 / 根类名 / tile 换算全部消费 share core；
 * 平铺单元的内联定位由本层按容器尺寸派生。
 */
import {
  computeWatermarkTile,
  estimateWatermarkTextSize,
  getWatermarkAria,
  getWatermarkClassNames,
  layoutWatermarkCells,
  splitWatermarkLines,
} from '@lh-ui/share/lib/core/watermark/logic'
import type { LhWatermarkCell, LhWatermarkProps } from './types'

export type { LhWatermarkProps } from './types'

/** 网格平铺单元数量上限（防极端尺寸性能问题） */
export const LH_WATERMARK_CELL_LIMIT = 60

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhWatermarkViewState {
  [key: string]: unknown
  classes: string[]
  ariaLabel: string
  renderLayer: boolean
  text: string
  cells: LhWatermarkCell[]
  /** 容器层内联样式（opacity / z-index / CSS 变量） */
  layerStyle: string
}

/**
 * 构建根视图状态：渲染判定 + 类名 + 文案 + 层样式变量。
 */
export function createLhWatermarkViewState(
  props: LhWatermarkProps,
  cells: LhWatermarkCell[] = [],
): LhWatermarkViewState {
  const fontSize = props.fontSize ?? 14
  const cssVars = [
    `--lh-watermark-rotate:${props.rotate ?? -22}deg`,
    `--lh-watermark-font-size:${fontSize}px`,
  ]
  if (props.fontColor) cssVars.push(`--lh-watermark-color:${props.fontColor}`)
  return {
    classes: getWatermarkClassNames({ fullscreen: props.fullscreen, disabled: props.disabled }),
    ariaLabel: getWatermarkAria(),
    renderLayer:
      !props.disabled && (Boolean(props.image) || splitWatermarkLines(props.content).length > 0),
    text: splitWatermarkLines(props.content).join('\n'),
    cells,
    layerStyle: `opacity:${props.opacity ?? 0.15};z-index:${props.zIndex ?? 100};${cssVars.join(';')}`,
  }
}

/**
 * 按容器尺寸与 props 换算网格平铺单元（上限 LH_WATERMARK_CELL_LIMIT）。
 */
export function buildWatermarkCells(
  props: LhWatermarkProps,
  width: number,
  height: number,
): LhWatermarkCell[] {
  const fontSize = props.fontSize ?? 14
  const tile = computeWatermarkTile({
    size: estimateWatermarkTextSize(splitWatermarkLines(props.content), fontSize),
    gapX: props.gapX ?? 100,
    gapY: props.gapY ?? props.gapX ?? 100,
  })
  return layoutWatermarkCells({
    width,
    height,
    tileWidth: tile.width,
    tileHeight: tile.height,
  })
    .slice(0, LH_WATERMARK_CELL_LIMIT)
    .map((p, i) => ({
      key: `cell-${i}-${p.x}-${p.y}`,
      cellStyle: `left:${p.x}px;top:${p.y}px;width:${tile.width}px;height:${tile.height}px;`,
    }))
}
