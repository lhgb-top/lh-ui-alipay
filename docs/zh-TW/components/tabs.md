# Tabs 分頁

分隔內容上具有關聯但屬於不同類別的資料集合。頁籤資料走 `items` prop（資料驅動，
替代插槽子元件），面板內容由預設插槽承載、按啟動 name 條件渲染。

> 受控語義：切換頁籤只發 `input` / `tab-change` 事件，由外層回寫 `model-value`。
> 鍵盤導覽（方向鍵 / Home / End / Delete）端上無鍵盤事件，不實作。

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">使用者管理</div>
      <div class="lh-tabs__tab">設定管理</div>
      <div class="lh-tabs__tab">角色管理</div>
    </div>
    <div class="lh-tabs__content">面板內容按 activeName 條件渲染</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">用户管理面板</view>
  <view a:if="{{activeName === 'config'}}">配置管理面板</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: '用户管理' },
      { name: 'config', label: '配置管理' },
      { name: 'role', label: '角色管理', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前啟動頁籤的 name（受控 v-model） | string | — |
| items | 頁籤資料（name / label / disabled） | array | `[]` |
| type | 外觀（line 線條 / card 卡片） | string | `line` |
| closable | 頁籤是否可關閉 | boolean | `false` |
| addable | 是否顯示新增按鈕 | boolean | `false` |
| tab-position | 頁籤位置（top / bottom） | string | `top` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 面板內容（使用方按啟動 name 自行條件渲染） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 啟動頁籤變化（v-model 通路） | `{ value }` |
| onTabChange | 啟動頁籤變化 | `{ name }` |
| onTabRemove | 關閉頁籤 | `{ name }`（被關閉的是啟動頁籤時聯動發 input / tab-change） |
| onTabAdd | 點按新增按鈕 | — |
