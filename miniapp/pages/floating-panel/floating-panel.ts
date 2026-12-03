Page({
  data: {
    activePanel: 'basic',
    // 空数组 = 未设置，组件回退 share 默认锚点 [60, '40%']
    basicAnchors: [],
    basicIndex: 0,
    customAnchors: [100, 300, 500],
    customIndex: 0,
    headerOnlyAnchors: [80, 320],
    headerOnlyIndex: 0,
    liveIndex: 0,
    liveHeight: 100,
    tip: '当前档位：1 / 2',
  },
  onSwitch(e) {
    const name = e.currentTarget.dataset.name
    const tips = {
      basic: '默认锚点：拖动把手或内容区，吸附 60px / 40% 两档',
      custom: '三档锚点：100 / 300 / 500 px',
      headerOnly: '仅头部可拖：content-draggable=false',
      live: '自定义 header 插槽 + heightChange 实时高度',
    }
    this.setData({ activePanel: name, tip: tips[name] })
  },
  onBasicChange(e) {
    this.setData({ basicIndex: e.detail.index, tip: `当前档位：${e.detail.index + 1} / 2` })
  },
  onCustomChange(e) {
    this.setData({ customIndex: e.detail.index, tip: `当前档位：${e.detail.index + 1} / 3` })
  },
  onHeaderOnlyChange(e) {
    this.setData({ headerOnlyIndex: e.detail.index, tip: `当前档位：${e.detail.index + 1} / 2` })
  },
  onLiveChange(e) {
    this.setData({ liveIndex: e.detail.index })
  },
  onLiveHeightChange(e) {
    this.setData({ liveHeight: e.detail.height })
  },
  onHeightChange(e) {
    this.setData({ liveHeight: e.detail.height })
  },
})
