Page({
  data: {
    visible: false,
    items: [
      { label: '新建文件', command: 'new' },
      { label: '导入文件', command: 'import' },
      { label: '保存', command: 'save', disabled: true },
    ],
    lastCommand: '',
  },
  onTrigger() {
    this.setData({ visible: !this.data.visible })
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
  onCommand(event: { detail?: { command?: string; item?: { label?: string }; index?: number } }) {
    const d = event.detail ?? {}
    this.setData({ visible: false, lastCommand: `${d.item?.label}（${d.command}）` })
  },
})
