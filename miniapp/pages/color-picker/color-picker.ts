Page({
  data: {
    color: '#2B4C7C',
    predefine: ['#2B4C7C', '#5B8C5A', '#C4A35A', '#B23A3A', '#7A6AA8', '#6E96A8'],
  },
  onColorChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
