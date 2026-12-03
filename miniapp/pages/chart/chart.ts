Page({
  data: {
    type: 'line',
    lineData: {
      labels: ['一月', '二月', '三月', '四月', '五月', '六月'],
      series: [
        { name: '营收', data: [120, 180, 150, 220, 260, 240] },
        { name: '支出', data: [90, 110, 130, 140, 180, 170] },
      ],
    },
    barData: {
      labels: ['杭州', '上海', '南京', '苏州'],
      series: [
        { name: '门店数', data: [12, 18, 9, 14] },
        { name: '仓储数', data: [3, 5, 2, 4] },
      ],
    },
    pieData: {
      labels: ['华东', '华北', '华南', '西南'],
      series: [{ name: '占比', data: [42, 28, 18, 12] }],
    },
    emptyData: { series: [] },
    lastSelect: '',
  },
  onTypeTap(event: { currentTarget?: { dataset?: { type?: string } } }) {
    const type = event.currentTarget?.dataset?.type ?? 'line'
    this.setData({ type, lastSelect: '' })
  },
  onChartSelect(event: { detail?: { label?: string; seriesName?: string; value?: number } }) {
    this.setData({
      lastSelect: `${event.detail?.seriesName ? event.detail.seriesName + ' · ' : ''}${event.detail?.label ?? ''} = ${event.detail?.value ?? ''}`,
    })
  },
})
