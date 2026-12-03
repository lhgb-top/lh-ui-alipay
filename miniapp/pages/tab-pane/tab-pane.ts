Page({
  data: {
    panes: [
      { name: 'a', label: '面板 A', active: true },
      { name: 'b', label: '面板 B', active: false },
      { name: 'c', label: '面板 C（禁用态登记）', active: false, disabled: true },
    ],
    activeName: 'a',
  },
  onPaneTap(event: { currentTarget?: { dataset?: { name?: string } } }) {
    const name = event.currentTarget?.dataset?.name ?? 'a'
    this.setData({
      activeName: name,
      panes: this.data.panes.map((pane) => ({ ...pane, active: pane.name === name })),
    })
  },
})
