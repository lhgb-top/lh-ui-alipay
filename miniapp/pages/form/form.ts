Page({
  data: {
    model: {
      name: '',
      age: null as number | null,
      agree: false,
    },
    rules: {
      name: [
        { required: true, message: '请输入用户名' },
        { min: 2, max: 8, message: '长度需在 2 到 8 个字符' },
      ],
      age: [{ required: true, message: '请输入年龄' }],
    },
    validateText: '',
  },
  onNameInput(event: { detail?: { value?: string } }) {
    this.setData({ 'model.name': event.detail?.value ?? '' })
  },
  onAgeInput(event: { detail?: { value?: number | null } }) {
    this.setData({ 'model.age': event.detail?.value ?? null })
  },
  onAgreeChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ 'model.agree': event.detail?.checked ?? false })
  },
  onValidate() {
    const form = (this as unknown as { selectComponent: (selector: string) => unknown })
      .selectComponent('#lh-form') as { validate: () => Promise<Record<string, string>> } | null
    if (!form) return
    form.validate().then((errors) => {
      const keys = Object.keys(errors)
      this.setData({
        validateText: keys.length === 0 ? '校验通过' : keys.map((k) => `${k}: ${errors[k]}`).join('；'),
      })
    })
  },
  onReset() {
    const form = (this as unknown as { selectComponent: (selector: string) => unknown })
      .selectComponent('#lh-form') as { resetFields: () => void } | null
    if (form) form.resetFields()
    // model 是使用方持有的受控数据：由外层回写（form reset 事件携带 initialValue 供回写）
    this.setData({
      model: { name: '', age: null, agree: false },
      validateText: '',
    })
  },
})
