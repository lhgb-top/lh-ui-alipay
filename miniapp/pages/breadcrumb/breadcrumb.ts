Page({
  data: {
    items: [
      { label: '首页', to: '/pages/index/index' },
      { label: '活动管理', to: '/pages/index/index' },
      { label: '活动详情' },
    ],
    arrowItems: [
      { label: '首页', to: '/pages/index/index' },
      { label: '商品列表', to: '/pages/index/index' },
      { label: '商品详情' },
    ],
    longItems: [
      { label: '首页', to: '/pages/index/index' },
      { label: '一级目录', to: '/pages/index/index' },
      { label: '二级目录', to: '/pages/index/index' },
      { label: '三级目录', to: '/pages/index/index' },
      { label: '当前页面' },
    ],
    lastClicked: '',
  },
  onItemClick(event: { detail?: { index?: number; item?: { label?: string }; to?: string } }) {
    const d = event.detail ?? {}
    this.setData({ lastClicked: `${d.item?.label}（${d.to}）` })
    // 跳转由使用方自行执行（组件不耦合导航 API）
    if (d.to) my.navigateTo({ url: d.to })
  },
})
