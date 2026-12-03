/**
 * transfer demo
 */
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: '苹果' },
      { key: 2, label: '香蕉' },
      { key: 3, label: '葡萄（禁用）', disabled: true },
      { key: 4, label: '芒果' },
      { key: 5, label: '荔枝' },
      { key: 6, label: '樱桃' },
    ],
  },
  onTransferInput(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event: {
    detail?: { value?: Array<string | number>; direction?: string }
  }) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
