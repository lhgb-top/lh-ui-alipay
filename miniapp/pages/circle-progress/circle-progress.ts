Page({
  data: {
    percent: 30,
    gradient: ['#2B4C7C', '#C4A35A'],
  },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
  onReset() {
    this.setData({ percent: 0 })
  },
})
