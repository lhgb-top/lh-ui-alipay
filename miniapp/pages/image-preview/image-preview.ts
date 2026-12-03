Page({
  data: {
    images: [
      'https://cdn.lh-ui.example/gallery/dyt1.jpg',
      'https://cdn.lh-ui.example/gallery/mountain.jpg',
      'https://cdn.lh-ui.example/gallery/ink.jpg',
    ],
    current: -1,
    currentText: '未打开',
    loop: true,
  },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onOpenThird() {
    this.selectComponent('#preview').open(2)
  },
  onOpenOverRange() {
    // 越界下标由 share resolveImagePreviewIndex 归一：loop 回绕 / 非循环钳制
    this.selectComponent('#preview').open(4)
  },
  onToggleLoop() {
    this.setData({ loop: !this.data.loop })
  },
  onClose() {
    this.selectComponent('#preview').close()
  },
  onChange(e) {
    const index = (e.detail ?? {}).index
    this.setData({ current: index, currentText: `第 ${index + 1} 张` })
  },
  onCloseEvent() {
    this.setData({ current: -1, currentText: '未打开' })
  },
})
