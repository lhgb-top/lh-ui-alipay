Page({
  data: {
    longText: 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备，中表里外共十仓。',
    changeDetail: '未触发',
  },
  onEllipsisChange(e: { detail: { expanded: boolean } }) {
    this.setData({ changeDetail: `expanded=${e.detail.expanded}` })
  },
})
