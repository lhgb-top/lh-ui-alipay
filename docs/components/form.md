# Form 表单

具有数据收集、校验和提交功能的表单容器（lh-form）+ 表单项（lh-form-item）。
小程序无 provide/inject：form 的 model / rules / 标签配置经 relations 主动下发
给每个 form-item，item 自身的同名 props 优先。

> 校验：`validate()`（经 selectComponent 调用）逐项 await 后聚合「字段 → 错误文案」
> 对象并发 `validate` 事件，返回空对象即全部通过（不采用 plus 的 reject 语义）。
> 重置：`resetFields()` 不直接改外层 model（受控数据归使用方）——逐项触发子节点
> resetField，由 form-item 发 `reset` 事件携带 initialValue，使用方据此回写 model。

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>用户名</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="请输入用户名" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>年龄</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="请输入年龄" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">协议</div>
      <div class="lh-form-item__content">表单控件承载在默认插槽</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="用户名" prop="name">
    <lh-input value="{{model.name}}" placeholder="请输入用户名" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="年龄" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">校验</lh-button>
    <lh-button onClick="onReset">重置</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: '请输入用户名' },
        { min: 2, max: 8, message: '长度需在 2 到 8 个字符' },
      ],
      age: [{ required: true, message: '请输入年龄' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // errors 为空对象即全部通过
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model 是受控数据，由外层回写
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 数据模型（字段值按 prop 路径读取） | object | `{}` |
| rules | 校验规则：{ 字段名: LhFormRule[] } | object | — |
| inline | 是否行内布局 | boolean | `false` |
| label-position | 标签位置（left / right / top / bottom） | string | `right` |
| label-width | 标签宽度（数字为 px） | string / number | — |
| show-message | 是否显示校验错误文案 | boolean | `true` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | lh-form-item 列表 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onValidate | 校验完成 | `{ errors }`（字段 → 错误文案，空对象即全部通过） |
| onReset | 重置完成 | — |

## 实例方法（经 selectComponent 获取）

| 方法 | 说明 | 返回 |
| --- | --- | --- |
| validate() | 校验全部字段（异步，不短路） | `Promise<Record<string, string>>` |
| validateField(prop) | 校验单个字段 | `Promise<Record<string, string>>` |
| resetFields() | 重置全部字段（逐项触发子节点 resetField） | — |

## Form.Item 表单项

`lh-form-item` 是表单项容器：标签（必填红星）+ 内容（默认插槽承载控件）+
错误文案。无父 form 时走兜底配置；item 自身的 rules / labelWidth /
labelPosition props 优先于 form 级下发。

```xml
<lh-form-item label="用户名" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| prop | 字段名（支持 a.b 路径，按 model 路径取值） | string | — |
| label | 标签文案 | string | — |
| rules | 字段级规则（未传时回退 form 级 rules[prop]） | array | `[]` |
| required | 是否必填（追加红星；同时参与校验合成） | boolean | `false` |
| label-width | 标签宽度（未传时回退 form 级） | string / number | — |
| label-position | 标签位置（未传时回退 form 级） | string | — |
| show-message | 是否显示校验错误文案（form 级同时生效） | boolean | `true` |
| value | 独立取值（传值时优先于 form model 的 prop 路径取值） | any | — |

### Slots

| 插槽 | 说明 |
| --- | --- |
| default | 表单控件 |

### Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onValidate | 字段校验完成 | `{ prop, error, valid }` |
| onReset | 字段重置 | `{ prop, initialValue }` |

### LhFormRule 规则结构

| 字段 | 说明 |
| --- | --- |
| required | 是否必填 |
| message | 错误文案 |
| trigger | 触发时机标记（blur / change……，core 不解释，UI 层按事件过滤） |
| type | 内置类型校验（string / number / boolean / array / email / url；空值跳过） |
| pattern | 正则校验（仅对字符串值生效） |
| min / max | 数值下限 / 上限；字符串 / 数组为长度 |
| len | 精确长度（string / array） |
| validator | 自定义校验器：返回错误文案，支持异步（Promise） |
