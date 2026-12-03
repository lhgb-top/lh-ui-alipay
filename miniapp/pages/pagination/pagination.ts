Page({
  data: {
    current: 1,
    pageSize: 10,
    simpleCurrent: 3,
  },
  onPageChange(event: { detail?: { current?: number } }) {
    this.setData({ current: event.detail?.current ?? 1 })
  },
  onSizeChange(event: { detail?: { size?: number } }) {
    // page-size 建议由外层受控回写（picker 展示值始终跟随 page-size prop）
    this.setData({ pageSize: event.detail?.size ?? 10, current: 1 })
  },
  onSimpleChange(event: { detail?: { current?: number } }) {
    this.setData({ simpleCurrent: event.detail?.current ?? 1 })
  },
})
