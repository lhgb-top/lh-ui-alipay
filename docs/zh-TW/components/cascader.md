# Cascader 級聯選擇器

級聯選擇器：觸發器 + 面板列（點選展開下一級）+ 搜尋結果，面版列 / 標籤 / 回顯文案全部由 logic 層預計算餵 setData。

> 端上登記：彈層為「層外攔截層 + 面板相對觸發器 absolute 定位」的 CSS 預設
> （無 DOM 測量）；`cascading` 懸停展開端上無 hover 語意，子級統一走**點選展開**；
> 多列與搜尋結果走 scroll-view 縱向捲動。鍵盤導覽（方向鍵 / Enter / Escape）
> 端上無鍵盤事件，不實作。佔位文字色走內聯色（share 的 `::placeholder` 規則
> 在 ACSS 淨化期被剔除）。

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
          <div class="lh-cascader-panel__item"><span>西湖區</span></div>
          <div class="lh-cascader-panel__item"><span>濱江區</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

單選點按有子級的項先展開下一級，選取末級才觸發 `input` / `change` 並關閉面板。
`show-all-levels` 為 false 時觸發器只回顯末級；`emit-path` 為 false 時
`input` / `change` 的 value 只輸出末級值。`change` 回呼參數 `path` 為選取節點路徑。

## 可選任意一級

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

`check-strictly` 下任意層級點按即選取（不再先展開）。

## 多選與摺疊標籤

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

多選以標籤展示（`collapse-tags` 摺疊為首個 + `+N` 計數），`input` 的 value 為末級值陣列。

## 可搜尋

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

面板內開啟搜尋框（大小寫不敏感，預設上限 50 條），結果按 `separator` 拼接全路徑。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 選取值（單選為路徑陣列，多選為末級值陣列；= 各端 modelValue） | array | `[]` |
| options | 選項資料（支援 item-config 欄位別名） | array | `[]` |
| size | 尺寸（未傳取全域設定，再兜底 medium） | string | 全域設定 |
| disabled | 是否停用 | boolean | `false` |
| clearable | 是否可清空 | boolean | `true` |
| placeholder | 佔位文案（未傳取語言包） | string | 語言包 `cascader.placeholder` |
| readonly | 唯讀 | boolean | `false` |
| show-all-levels | 回顯是否展示所有層級 | boolean | `true` |
| check-strictly | 父子不聯動（可選任意一級） | boolean | `false` |
| emit-path | input / change 是否輸出完整路徑 | boolean | `true` |
| multiple | 多選 | boolean | `false` |
| cascading | 懸停展開（端上無 hover，忽略） | boolean | `true` |
| separator | 分隔符（回顯 / 標籤拼接） | string | `/` |
| collapse-tags | 摺疊標籤 | boolean | `false` |
| filterable | 可搜尋 | boolean | `false` |
| item-config | 欄位別名對應（value / label / children / disabled / leaf） | object | `{}` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 值同步（v-model 語意，受控模式需回寫 value） | `{ value }` |
| onChange | 選取 / 清空 | `{ value, path }`（清空時 `path: null`） |
