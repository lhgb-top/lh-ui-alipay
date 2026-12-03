Page({
  data: {
    current: 1,
    items: [
      { title: '第一步', description: '填写基本信息' },
      { title: '第二步', description: '上传资质材料' },
      { title: '第三步', description: '等待人工审核' },
      { title: '第四步', description: '完成开通' },
    ],
    errorCurrent: 1,
    verticalCurrent: 2,
    verticalItems: [
      { title: '提交申请', description: '2026-11-01 10:00' },
      { title: '审核中', description: '预计 1 个工作日' },
      { title: '打款', description: '审核通过后 24h 内' },
      { title: '完成' },
    ],
  },
  onStepInput(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
  onErrorInput(event: { detail?: { value?: number } }) {
    this.setData({ errorCurrent: event.detail?.value ?? 0 })
  },
  onVerticalInput(event: { detail?: { value?: number } }) {
    this.setData({ verticalCurrent: event.detail?.value ?? 0 })
  },
})
