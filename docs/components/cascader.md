# Cascader 级联选择

级联选择器：触发器 + 面板列（点击展开下一级）+ 搜索结果，面板列 / 标签 / 回显文案全部由 logic 层预计算喂 setData。

> 端上登记：弹层为「层外拦截层 + 面板相对触发器 absolute 定位」的 CSS 预设
> （无 DOM 测量）；`cascading` 悬停展开端上无 hover 语义，子级统一走**点击展开**；
> 多列与搜索结果走 scroll-view 纵向滚动。键盘导航（方向键 / Enter / Escape）
> 端上无键盘事件，不实现。占位文字色走内联色（share 的 `::placeholder` 规则
> 在 ACSS 净化期被剔除）。

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">浙江 / 杭州</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>浙江</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>江苏</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>杭州</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>宁波</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>西湖区</span></div>
          <div class="lh-cascader-panel__item"><span>滨江区</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: '浙江',
        children: [
          { value: 'hangzhou', label: '杭州', children: [{ value: 'xihu', label: '西湖区' }] },
          { value: 'ningbo', label: '宁波' },
        ],
      },
      { value: 'jiangsu', label: '江苏' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

单选点按有子级的项先展开下一级，选中末级才触发 `input` / `change` 并关闭面板。
`show-all-levels` 为 false 时触发器只回显末级；`emit-path` 为 false 时
`input` / `change` 的 value 只输出末级值。`change` 回参 `path` 为选中节点路径。

## 可选任意一级

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

`check-strictly` 下任意层级点按即选中（不再先展开）。

## 多选与折叠标签

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

多选以标签展示（`collapse-tags` 折叠为首个 + `+N` 计数），`input` 的 value 为末级值数组。

## 可搜索

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

面板内打开搜索框（大小写不敏感，默认上限 50 条），结果按 `separator` 拼接全路径。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 选中值（单选为路径数组，多选为末级值数组；= 各端 modelValue） | array | `[]` |
| options | 选项数据（支持 item-config 字段别名） | array | `[]` |
| size | 尺寸（未传取全局配置，再兜底 medium） | string | 全局配置 |
| disabled | 是否禁用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `true` |
| placeholder | 占位文案（未传取语言包） | string | 语言包 `cascader.placeholder` |
| readonly | 只读 | boolean | `false` |
| show-all-levels | 回显是否展示所有层级 | boolean | `true` |
| check-strictly | 父子不联动（可选任意一级） | boolean | `false` |
| emit-path | input / change 是否输出完整路径 | boolean | `true` |
| multiple | 多选 | boolean | `false` |
| cascading | 悬停展开（端上无 hover，忽略） | boolean | `true` |
| separator | 分隔符（回显 / 标签拼接） | string | `/` |
| collapse-tags | 折叠标签 | boolean | `false` |
| filterable | 可搜索 | boolean | `false` |
| item-config | 字段别名映射（value / label / children / disabled / leaf） | object | `{}` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 值同步（v-model 语义，受控模式需回写 value） | `{ value }` |
| onChange | 选中 / 清空 | `{ value, path }`（清空时 `path: null`） |
