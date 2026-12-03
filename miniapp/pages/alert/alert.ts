Page({
  data: {
    alerts: [
      { type: 'info', title: '信息提示的标题' },
      { type: 'success', title: '成功提示的标题' },
      { type: 'warning', title: '警告提示的标题' },
      { type: 'danger', title: '错误提示的标题' },
    ],
  },
  // 组件受控：close 事件仅用于运行时调试观察
  noop() {},
})
