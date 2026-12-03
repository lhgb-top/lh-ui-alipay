Page({
  data: {
    panels: [
      { name: '1', title: '第一项', expanded: true },
      { name: '2', title: '第二项', expanded: false },
      { name: '3', title: '第三项（禁用）', expanded: false, disabled: true },
    ],
    log: '',
  },
  onPanelToggle(event: { currentTarget?: { dataset?: { index?: number | string } }; detail?: { key?: string | number } }) {
    const raw = event.currentTarget?.dataset?.index
    const index = typeof raw === 'number' ? raw : Number(raw)
    const panels = this.data.panels.map((panel, i) =>
      i === index ? { ...panel, expanded: !panel.expanded } : panel,
    )
    this.setData({ panels, log: `toggle: ${event.detail?.key ?? ''}` })
  },
})
