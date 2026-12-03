/**
 * progress demo
 */
Page({
  data: {
    percent: 30,
  },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
