# Form 表單

具有資料收集、驗證和提交功能的表單容器（lh-form）+ 表單項（lh-form-item）。
小程式無 provide / inject：form 的 model / rules / 標籤設定經 relations 主動下發
給每個 form-item，item 自身的同名 props 優先。

> 驗證：`validate()`（經 selectComponent 呼叫）逐項 await 後聚合「欄位 → 錯誤文案」
> 物件並發 `validate` 事件，傳回空物件即全部通過（不採用 plus 的 reject 語意）。
> 重設：`resetFields()` 不直接改外層 model（受控資料歸使用方）——逐項觸發子節點
> resetField，由 form-item 發 `reset` 事件攜帶 initialValue，使用方據此回寫 model。

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>使用者名稱</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="請輸入使用者名稱" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>年齡</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="請輸入年齡" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">協議</div>
      <div class="lh-form-item__content">表單控制項承載在預設插槽</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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
      // errors 為空物件即全部通過
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model 是受控資料，由外層回寫
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model | 資料模型（欄位值按 prop 路徑讀取） | object | `{}` |
| rules | 驗證規則：{ 欄位名: LhFormRule[] } | object | — |
| inline | 是否行內版面配置 | boolean | `false` |
| label-position | 標籤位置（left / right / top / bottom） | string | `right` |
| label-width | 標籤寬度（數字為 px） | string / number | — |
| show-message | 是否顯示驗證錯誤文案 | boolean | `true` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | lh-form-item 列表 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onValidate | 驗證完成 | `{ errors }`（欄位 → 錯誤文案，空物件即全部通過） |
| onReset | 重設完成 | — |

## 實例方法（經 selectComponent 獲取）

| 方法 | 說明 | 傳回 |
| --- | --- | --- |
| validate() | 驗證全部欄位（非同步，不短路） | `Promise<Record<string, string>>` |
| validateField(prop) | 驗證單個欄位 | `Promise<Record<string, string>>` |
| resetFields() | 重設全部欄位（逐項觸發子節點 resetField） | — |

## Form.Item 表單項

`lh-form-item` 是表單項容器：標籤（必填紅星）+ 內容（預設插槽承載控制項）+
錯誤文案。無父 form 時走兜底設定；item 自身的 rules / labelWidth /
labelPosition props 優先於 form 級下發。

```xml
<lh-form-item label="用户名" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| prop | 欄位名（支援 a.b 路徑，按 model 路徑取值） | string | — |
| label | 標籤文案 | string | — |
| rules | 欄位級規則（未傳時回退 form 級 rules[prop]） | array | `[]` |
| required | 是否必填（追加紅星；同時參與驗證合成） | boolean | `false` |
| label-width | 標籤寬度（未傳時回退 form 級） | string / number | — |
| label-position | 標籤位置（未傳時回退 form 級） | string | — |
| show-message | 是否顯示驗證錯誤文案（form 級同時生效） | boolean | `true` |
| value | 獨立取值（傳值時優先於 form model 的 prop 路徑取值） | any | — |

### Slots

| 插槽 | 說明 |
| --- | --- |
| default | 表單控制項 |

### Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onValidate | 欄位驗證完成 | `{ prop, error, valid }` |
| onReset | 欄位重設 | `{ prop, initialValue }` |

### LhFormRule 規則結構

| 欄位 | 說明 |
| --- | --- |
| required | 是否必填 |
| message | 錯誤文案 |
| trigger | 觸發時機標記（blur / change……，core 不解釋，UI 層按事件過濾） |
| type | 內建型別驗證（string / number / boolean / array / email / url；空值跳過） |
| pattern | 正規驗證（僅對字串值生效） |
| min / max | 數值下限 / 上限；字串 / 陣列為長度 |
| len | 精確長度（string / array） |
| validator | 自訂驗證器：傳回錯誤文案，支援非同步（Promise） |
