Page({
  data: {
    value: 'day',
    options: [
      { label: '日', value: 'day' },
      { label: '周', value: 'week' },
      { label: '月', value: 'month', disabled: true },
      { label: '年', value: 'year' },
    ],
    framework: 'vue',
    frameworkOptions: ['vue', 'react', 'svelte'],
    blockValue: 'list',
  },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onFrameworkInput(event: { detail?: { value?: string } }) {
    this.setData({ framework: event.detail?.value ?? '' })
  },
  onBlockInput(event: { detail?: { value?: string } }) {
    this.setData({ blockValue: event.detail?.value ?? '' })
  },
})
