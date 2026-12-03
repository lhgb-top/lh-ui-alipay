Page({
  data: {
    visible: false,
    titledVisible: false,
    strictVisible: false,
    items: [
      { name: '拍照', group: 'capture' },
      { name: '从相册选择', group: 'capture' },
      { name: '保存到本地', subname: '下载原图到相册' },
      { name: '删除', color: 'danger' },
    ],
    titledItems: [{ name: '保存为图片' }, { name: '导出为 PDF', color: '#2B4C7C' }],
    lastEvent: '',
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false, lastEvent: `select ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false, lastEvent: 'cancel' })
  },
  onTitledOpen() {
    this.setData({ titledVisible: true })
  },
  onTitledSelect(e) {
    this.setData({ titledVisible: false, lastEvent: `select ${e.detail.name}` })
  },
  onTitledCancel() {
    this.setData({ titledVisible: false, lastEvent: 'cancel（隐藏取消按钮）' })
  },
  onStrictOpen() {
    this.setData({ strictVisible: true })
  },
  onStrictSelect(e) {
    this.setData({ strictVisible: false, lastEvent: `select ${e.detail.name}` })
  },
})
