/**
 * cascader demo
 */
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: '浙江',
        children: [
          {
            value: 'hangzhou',
            label: '杭州',
            children: [
              { value: 'xihu', label: '西湖区' },
              { value: 'binjiang', label: '滨江区' },
            ],
          },
          {
            value: 'ningbo',
            label: '宁波',
            children: [{ value: 'haishu', label: '海曙区' }],
          },
        ],
      },
      {
        value: 'jiangsu',
        label: '江苏',
        children: [
          {
            value: 'nanjing',
            label: '南京',
            children: [{ value: 'xuanwu', label: '玄武区' }],
          },
        ],
      },
    ],
  },
  onCascaderInput(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event: {
    detail?: { value?: Array<string | number>; path?: Array<Record<string, unknown>> | null }
  }) {
    const d = event.detail ?? {}
    console.log('cascader change', d.value, d.path)
  },
})
