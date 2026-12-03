Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: '第一项', content: '这是第一项的折叠内容。' },
      { name: '2', title: '第二项', content: '这是第二项的折叠内容：默认收起，点按展开。' },
      { name: '3', title: '第三项', content: '受控模式：显隐由 active-names 驱动。' },
    ],
  },
  onChange(event: { detail?: { activeKeys?: string[] } }) {
    this.setData({ activeNames: event.detail?.activeKeys ?? [] })
  },
})
