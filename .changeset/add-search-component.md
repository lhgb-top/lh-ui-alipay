---
'@lh-ui/alipay': minor
---

新增 `lh-search` 搜索框组件（新组件族批次 1，wxapp 结构翻译）：

- **形态**：原生 input 封装（confirm-type="search"，onConfirm 映射到 search
  事件）；onInput 经防抖合并回写（triggerEvent input，v-model 路径）
- **Props**：model-value / placeholder / shape（round 默认、square）/
  clearable（默认 true）/ disabled / readonly / max-length（0 = 不截断）/
  cancel-text / aria-label
- **Events**：input（防抖合并回写）/ search / cancel / clear / focus / blur
- 清除 / 取消显隐由 share core/search 纯函数派生；demo 页与 docs 页同步登记；
  单测覆盖视图状态映射 + 防抖触发器 + properties 默认值
