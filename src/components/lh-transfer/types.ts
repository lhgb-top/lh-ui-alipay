/**
 * lh-transfer 属性与事件的对外类型（消费 share core transfer 契约）
 */
export type { LhTransferProps, LhTransferState, LhTransferViewItem } from './logic'
export {
  buildTransferView,
  getEmptyText,
  getSearchPlaceholder,
  LH_TRANSFER_DEFAULTS,
  moveTransfer,
  resolveLeftTitle,
  resolveRightTitle,
  resolveSourceKeys,
  toggleItemChecked,
  toggleSideAll,
} from './logic'
export type { LhTransferItem, LhTransferSide } from '@lh-ui/share/lib/core/transfer/types'
