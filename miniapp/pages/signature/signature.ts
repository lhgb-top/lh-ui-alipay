Page({
  data: {
    exportedBasic: '',
    lastEvent: '',
  },
  onStart(e) {
    this.setData({ lastEvent: `start (${e.detail.x}, ${e.detail.y})` })
  },
  onSigning(e) {
    this.setData({ lastEvent: `signing (${e.detail.x}, ${e.detail.y})` })
  },
  onEnd() {
    this.setData({ lastEvent: 'end' })
  },
  onUndoBasic() {
    this.selectComponent('#sigBasic').undo()
  },
  onClearBasic() {
    this.selectComponent('#sigBasic').clear()
  },
  onExportBasic() {
    this.selectComponent('#sigBasic').toDataURL('image/png', 0.92)
  },
  onExportedBasic(e) {
    this.setData({ exportedBasic: e.detail.url.slice(0, 48) + '…' })
  },
})
