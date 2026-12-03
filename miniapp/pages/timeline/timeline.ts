Page({
  data: {
    items: [
      { content: '提交申请', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: '审核通过', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: '审核驳回：材料缺失', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: '等待重新提交', timestamp: '2026-11-04 08:00', hollow: true },
    ],
    alternateItems: [
      { content: '左侧节点', timestamp: '09:00', type: 'success' },
      { content: '右侧节点', timestamp: '10:00', type: 'warning' },
      { content: '左侧节点', timestamp: '11:00', type: 'danger' },
      { content: '右侧节点', timestamp: '12:00' },
    ],
  },
})
