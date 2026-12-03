# Select 選擇器

下拉選擇器。選項資料走 `options` prop；顯隱受控（`visible` prop，與 lh-dropdown
同款）：點按觸發器發 `visible-change`，由外層決定顯隱。

> 端上無 hover / 鍵盤語意：方向鍵高亮鏈路不落圖，選項點按直接選取。
> filterable 的過濾串為元件內部狀態（選取後清空）。
> 無 DOM 測量與 popper 執行時：面板定位為 scss 預設（祖先相對定位 + 下拉絕對
> 定位），層外攔截層為結構性元素。多選 / 遠端搜尋端上不支援。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">上海</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">北京</div>
        <div class="lh-select__option lh-select__option--selected">上海</div>
        <div class="lh-select__option lh-select__option--disabled">廣州</div>
        <div class="lh-select__option">深圳</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="请选择城市"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: '北京', value: 'beijing' },
      { label: '上海', value: 'shanghai' },
      { label: '广州', value: 'guangzhou', disabled: true },
      { label: '深圳', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 當前值（options[].value 之一；null / 未命中視為未選） | string / number / boolean | `null` |
| options | 選項資料（label / value / disabled） | array | `[]` |
| placeholder | 佔位文案（未傳取語言包「請選擇」） | string | — |
| disabled | 是否停用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `false` |
| filterable | 是否可過濾（觸發器內輸入按 label 過濾） | boolean | `false` |
| size | 尺寸（small / medium / large） | string | 全域設定 / `medium` |
| visible | 下拉面板是否展開（受控） | boolean | `false` |
| popper-class | 彈出層自訂類別名 | string | — |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 選取選項 | `{ value, option, index }` |
| onClear | 清空按鈕點按 | — |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onClose | 面板關閉（選項點按 / 遮罩點按） | — |
