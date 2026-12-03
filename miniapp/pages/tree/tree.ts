/**
 * tree demo
 */
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: '部门 A',
        children: [
          {
            key: '1-1',
            label: '研发组',
            children: [
              { key: '1-1-1', label: '前端' },
              { key: '1-1-2', label: '后端' },
            ],
          },
          { key: '1-2', label: '产品组' },
        ],
      },
      {
        key: '2',
        label: '部门 B',
        children: [{ key: '2-1', label: '运营组' }],
      },
    ],
  },
  onExpand(event: { detail?: { key?: string; expanded?: boolean; expandedKeys?: string[] } }) {
    const d = event.detail ?? {}
    console.log('tree expand', d.key, d.expanded, d.expandedKeys)
  },
  onSelect(event: { detail?: { key?: string; node?: Record<string, unknown>; selectedKeys?: string[] } }) {
    const d = event.detail ?? {}
    console.log('tree select', d.key, d.selectedKeys)
  },
  onCheck(event: { detail?: { key?: string; checkedKeys?: string[] } }) {
    const d = event.detail ?? {}
    console.log('tree check', d.key, d.checkedKeys)
  },
})
