Page({
  data: {
    value: '',
    treeData: [
      {
        key: '1',
        label: '华东',
        children: [
          { key: '1-1', label: '浙江', children: [{ key: '1-1-1', label: '杭州' }] },
          { key: '1-2', label: '上海' },
        ],
      },
      {
        key: '2',
        label: '华北',
        children: [{ key: '2-1', label: '北京' }],
      },
    ],
  },
  onValueChange(event: { detail?: { value?: unknown } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
