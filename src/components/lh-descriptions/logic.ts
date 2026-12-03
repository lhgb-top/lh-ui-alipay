/**
 * lh-descriptions 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Descriptions props 对齐：title / column / border /
 * items（label / value / span 三元组）。share 的 getDescriptionsClassNames
 * （根类名 + --border 修饰）与 buildDescriptionRows（按 span 归一化、钳制、换行、
 * 末行补位）是真源。
 *
 * 【平台差异登记】
 * - 纯渲染组件，无事件、无内部状态；行结构由 share buildDescriptionRows 预计算。
 * - plus / uniapp 的响应式 column（媒体查询断点降级）端上不可用——小程序无媒体
 *   查询且无容器查询，**columns 固定为 prop 值**（默认 3），由使用方按屏幕宽度
 *   自行决定；同理 size（plus 的字号档位）与 direction 契约字段端上不保留
 *   （uniapp 契约亦无此二字段）。
 * - 标题区仅在 title prop 传入时渲染（小程序无法探测具名插槽是否占位，同
 *   lh-empty 先例）。
 * - 行内布局同 uniapp：每行内联 flex + 百分比 basis（label 与 content 各占单元格
 *   一半），样式经 styleToString 序列化为 AXML style 文本。
 * - 语义标签 dl/dt/dd 换成 view + share BEM 类（WXSS/ACSS 标签选择器不可用）。
 */
import { buildDescriptionRows, getDescriptionsClassNames } from '@lh-ui/share/lib/core/descriptions/logic'
import type { LhDescriptionsItem } from '@lh-ui/share/lib/core/descriptions/types'
import { styleToString } from '../../utils/props'

/** 描述列表组件的属性 */
export interface LhDescriptionsProps {
  /** 描述列表标题（传入才渲染标题区） */
  title: string
  /** 每行展示的条目列数（固定值，端上无响应式降级） */
  column: number
  /** 是否展示边框（带边框的表格布局） */
  border: boolean
  /** 条目列表（label / value / span 三元组，share LhDescriptionsItem 契约） */
  items: LhDescriptionsItem[]
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_DESCRIPTIONS_DEFAULTS: LhDescriptionsProps = {
  title: '',
  column: 3,
  border: false,
  items: [] as LhDescriptionsItem[],
}

/** 根 class 列表（share getDescriptionsClassNames 真源：--border 修饰） */
export function getDescriptionsClasses(props: LhDescriptionsProps): string[] {
  return getDescriptionsClassNames({ column: props.column, border: props.border })
}

/** 单元格视图（setData-ready：类名外的布局全部预计算为内联 style 字符串） */
export interface LhDescriptionsCellView {
  /** 稳定字符串键（a:key 用） */
  key: string
  /** 条目标签 */
  label: string
  /** 条目内容（string | number 归一为字符串；undefined 渲染空串） */
  value: string
  /** 标签单元格内联样式（flex: 0 0 <labelBasis>%） */
  labelStyle: string
  /** 内容单元格内联样式（flex: 0 0 <contentBasis>%） */
  contentStyle: string
}

/** 行视图（setData-ready） */
export interface LhDescriptionsRowView {
  /** 稳定字符串键（a:key 用） */
  key: string
  /** 行内单元格（label + content 成对） */
  cells: LhDescriptionsCellView[]
  /** 行内联样式（display: flex，share styles 的 __row 无 display 属性，同 uniapp） */
  rowStyle: string
  /** 是否存在末行补位单元 */
  hasFiller: boolean
  /** 补位单元内联样式（无补位时为空串） */
  fillerStyle: string
}

/** 安全列数：非法值（<=0 / 非数字）兜底为 1（同 share buildDescriptionRows 的内部守卫） */
function safeColumn(column: number): number {
  return Math.max(1, Math.floor(column) || 1)
}

/**
 * 预计算描述列表行视图（直接喂 setData）：
 * 行结构由 share buildDescriptionRows 产出（span 归一化、钳制、换行、末行补位），
 * 端侧补 labelBasis / contentBasis 百分比计算（label 与 content 各占单元格一半，
 * 与 uniapp 同一套计算），模板零计算渲染。
 */
export function buildDescriptionsRows(props: LhDescriptionsProps): LhDescriptionsRowView[] {
  const column = safeColumn(props.column)
  const labelBasis = 100 / (column * 2)
  const contentBasis = (span: number) => (span * 100) / column - labelBasis

  return buildDescriptionRows(props.items, column).map((row, rowIndex) => ({
    key: `row-${rowIndex}`,
    rowStyle: styleToString({ display: 'flex' }),
    cells: row.cells.map((cell, cellIndex) => ({
      key: `cell-${rowIndex}-${cellIndex}`,
      label: String(cell.item.label ?? ''),
      value: cell.item.value === undefined || cell.item.value === null ? '' : String(cell.item.value),
      labelStyle: styleToString({ flex: `0 0 ${labelBasis}%` }),
      contentStyle: styleToString({ flex: `0 0 ${contentBasis(cell.span)}%` }),
    })),
    hasFiller: row.filler > 0,
    fillerStyle: styleToString({ flex: `0 0 ${contentBasis(row.filler)}%` }),
  }))
}

/** buildViewState：setData-ready 的完整视图状态 */
export function buildDescriptionsViewState(props: LhDescriptionsProps) {
  return {
    classes: getDescriptionsClasses(props),
    title: props.title,
    hasTitle: props.title !== '',
    rows: buildDescriptionsRows(props),
  }
}
