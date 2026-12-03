# TabPane 標籤頁面板

常駐渲染的標籤頁面板（hidden 顯隱、保留內部狀態），與 lh-tabs 資料驅動容器配合或獨立使用。

> 端上適配：wxapp 的 name / label / disabled 經 parent relations 註冊到容器，
> 活躍態由容器下發；支付寶端容器為 items 資料驅動單元件（無 relations 註冊面），
> 本元件改為**獨立宣告式元件**：active 由使用方直接下發（按容器 activeName 判斷）。

<div class="sim-frame">
  <div class="lh-tab-pane">「面板 A」的內容（active 時可見）</div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tab-pane name="a" label="面板 A" active="{{activeName === 'a'}}">面板 A 内容</lh-tab-pane>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| name | 頁簽名（唯一標識，與容器 modelValue 匹配） | string | `''` |
| label | 頁簽頭文案 | string | `''` |
| disabled | 停用（頭部項不可點選，由容器承擔） | boolean | `false` |
| active | 活躍態（面板可見性） | boolean | `false` |
