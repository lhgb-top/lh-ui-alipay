Page({
  data: {
    selected: -1,
    steps: [
      { index: 0, status: 'finish', title: '下单', description: '已提交订单' },
      { index: 1, status: 'process', title: '支付', description: '等待付款' },
      { index: 2, status: 'wait', title: '发货', description: '' },
      { index: 3, status: 'error', title: '异常件', description: '地址无效', lineLast: true },
    ],
  },
  onStepSelect(event: { detail?: { index?: number } }) {
    this.setData({ selected: event.detail?.index ?? -1 })
  },
})
