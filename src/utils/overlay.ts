/**
 * 弹层叠加 z-index 分配（模块级单例）
 *
 * 对齐 wxapp 端 utils/overlay.ts 的 nextLhZIndex 口径：自 2000 起递增，
 * 每次弹层打开取新值。自管显隐的浮层组件（autocomplete / mentions /
 * color-picker / tree-select / root-portal）消费；受控显隐组件
 * （dropdown / popover / tooltip / popconfirm / select）仍走
 * props.zIndex > getLhConfig().zIndex 优先级，不经此模块。
 */

/** z-index 起点（与 wxapp / uniapp 端同基数） */
const LH_Z_INDEX_BASE = 2000

let lhZIndexCursor = LH_Z_INDEX_BASE

/** 取下一个 z-index（每次弹层打开调用） */
export function nextLhZIndex(): number {
  lhZIndexCursor += 1
  return lhZIndexCursor
}

/** 重置游标（仅测试用：保证用例间确定性） */
export function resetLhZIndex(): void {
  lhZIndexCursor = LH_Z_INDEX_BASE
}
