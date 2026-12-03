Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: '工作台', children: [{ key: '1-1', label: '概览' }, { key: '1-2', label: '分析' }] },
      { key: '2', label: '系统设置' },
      { key: '3', label: '退出', disabled: true },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    if (event.detail?.key) this.setData({ active: event.detail.key })
  },
})
