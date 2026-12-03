---
'@lh-ui/alipay': patch
---

遗留问题复评修复（61 组件面）：

- lh-calendar 补 `types.ts`：LhCalendarPlainCell / LhCalendarPanelState /
  LhCalendarProps / LhCalendarSelectionResult 从 logic.ts 迁入 types.ts，
  logic.ts / lh-calendar.ts / 单测的类型引用改走 ./types（与 61 组件统一步态）
- registry 契约加固：四件套断言补 logic.ts / types.ts 存在性（host 豁免），
  堵住类型文件漏网的契约漏洞
- docs 契约对齐（功能性误导优先）：
  - anchor items 字段 `label` → `title`（示例与 Props 表双修，补 children、删 level）
  - backtop right/bottom 默认值 `40` → `20`、target 默认值补 `page`
  - upload max-size 文案 10MB → 5MB（share LH_UPLOAD_MAX_SIZE）、补 onRemove
    事件、补 Slots 表、trigger-text 说明改为语言包兜底
  - virtual-list 补 `estimated-item-height`（动态高度模式开关）与用法说明
  - notification 补 `stack`（堆叠队列模式入口）
  - popconfirm / popover / tooltip 补延迟类 prop，drawer 补 footer 插槽，
    affix / dropdown / backtop / popconfirm / popover / tooltip / upload 补
    Slots 表，tree data 补 isLeaf，spinner 尺寸枚举补 mini / x-large，
    dropdown placement 枚举写全，drawer size 默认值标 30%（share 兜底）
