---
'@lh-ui/alipay': patch
---

Track C 小程序端 a11y 补齐（alipay 部分，31 件交互类组件）：

- 交互类组件按组件语义补 aria 状态属性（支付宝 AXML 支持 aria-* 落图），
  属性一律经 logic 层展平为 AXML 可绑字段、axml 写属性占位，与
  lh-checkbox / lh-radio / lh-notification 的既有写法一致：
  - 表单类：lh-input（aria-label，share getInputAria）、lh-autocomplete /
    lh-mentions（触发器 role=combobox + aria-expanded/haspopup/controls，
    面板 role=listbox、选项 role=option + aria-selected/aria-disabled，
    share getAutocompleteTriggerAria 等真源）、lh-select（同 combobox 形态，
    选项 aria-selected 命中当前值）、lh-cascader（触发器 + 列
    role=listbox/aria-level + 面板项 role=option，share
    getCascaderTriggerAria / ColumnAria / ItemAria）、lh-color-picker
    （触发器 role=button、面板 role=dialog、饱和度板 / 滑杆 role=slider
    - aria-label/valuenow/valuemin/valuemax，端侧轻量纯函数）、
      lh-date-picker / lh-time-picker（触发器 aria-expanded/haspopup=
      dialog/controls、面板 role=dialog、时间列 role=listbox + aria-label、
      列项 aria-selected、天单元格 aria-selected/aria-disabled，share
      getDatePickerTriggerAria / getTimePickerTriggerAria 等真源）、
      lh-input-tag（role=combobox + 删除按钮 role=button/aria-label，
      语言包 inputTag.removeTag）、lh-form-item（内容区 aria-required /
      aria-invalid / aria-describedby 指向错误文案元素，share
      getFormFieldAria / getFormFieldErrorId 真源）
  - 浮层类：lh-dialog（role=dialog + aria-modal，share getDialogAria）、
    lh-dropdown / lh-dropdown-item（触发器 aria-expanded/haspopup=menu，
    菜单 role=menu、项 role=menuitem + aria-disabled，share
    getDropdownTriggerAria / getMenuAria / getItemAria）、lh-popconfirm
    （气泡 role=alertdialog）、lh-popover（role=dialog + 标题走
    aria-label，端上 labelledby 替代登记）、lh-tooltip（aria-describedby
    仅 visible 时输出避免引用失效元素，role=tooltip）、lh-backtop
    （role=button + aria-label，语言包 backtop.label 真源）
  - 导航 / 数据展示类：lh-breadcrumb-item（末项 aria-current=page，
    share getBreadcrumbItemAria）、lh-calendar（单元格 aria-current=date
    - aria-disabled，share getCalendarCellAria）、lh-collapse /
      lh-collapse-item（头部 role=button + aria-expanded/aria-disabled）、
      lh-menu-item / lh-sub-menu（role=menuitem + aria-disabled/expanded，
      share getMenuItemAria / getSubMenuAria）、lh-tab-pane（role=tabpanel）、
      lh-tabs（页签头 role=tablist、页签 role=tab + aria-selected/
      aria-disabled/aria-controls，share getTablistAria / getTabAria）、
      lh-table（可排序列头 aria-sort=ascending/descending/none，share
      getTableSortAria）、lh-timeline（role=list / listitem）、
      lh-transfer（面板 role=listbox、项 role=option + aria-selected/
      aria-disabled）、lh-tree（role=tree、节点 role=treeitem + aria-level/
      expanded/selected/checked/disabled，share getTreeAria /
      getTreeNodeAria）、lh-tree-select（触发器 role=combobox +
      aria-haspopup=tree）、lh-virtual-list（role=list、窗口项
      role=listitem）
- 优先消费 @lh-ui/share/core 已有的 get*Aria 真源（经本仓 logic.ts 引入
  展平），share 无对应 aria 的组件（backtop / input-tag / color-picker /
  collapse / timeline / transfer / tree-select / virtual-list）用端侧
  轻量纯函数并登记于 logic 头注释；同步修正各组件头注释里
  「aria 属性不接入（MP 无障碍属性通道）」的过时降级登记
- 测试断言：tests/ 的 aria 相关断言由 6 条增至 37 条（覆盖 20 个 spec，
  校验 logic 层展平后的 aria 字段输出：展开 / 选中 / 禁用 / 排序 /
  层级等状态联动），单测全绿（104 文件 / 1025 用例）
