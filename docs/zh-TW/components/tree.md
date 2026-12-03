# Tree 樹狀元件

資料驅動的樹：展開 / 選取 / 勾選全部由鍵集合驅動（`expanded-keys` / `selected-keys` /
`checked-keys`），勾選級聯（後代 + 祖先回溯）由 share core 純函式承載。

> 端上登記：展開箭頭為 ▸ 字元 + `--expanded` 旋轉類；勾選框是純 CSS 元素
> （`__checkbox` 的 `::after` 偽元素繪勾 / 半選橫杠）。Lazy 載入（load 回呼）、
> 虛擬捲動與鍵盤導覽端上不支援（properties 不能傳函式 / 無鍵盤事件）；
> 長列表由 `max-height` + scroll-view 兜底。

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">部門 A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">研發組</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">前端</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">後端</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: '部门 A',
        children: [
          { key: '1-1', label: '研发组', children: [{ key: '1-1-1', label: '前端' }] },
          { key: '1-2', label: '产品组' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

點按節點本體同時觸發展開與選取（`expand-on-click-node` 控制展開部分，
預設 true）；點箭頭僅切換展開。受控模式傳 `expanded-keys` / `selected-keys` /
`checked-keys` 陣列，否則走元件內部態（`default-*` 為初始值）。

## 勾選與父子不聯動

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

預設父子聯動（半選由 CSS 偽元素繪橫杠）；`check-strictly` 下每項獨立二態。

## 捲動容器

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

設定 `max-height` 後渲染 scroll-view 縱向捲動兜底長列表。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 樹資料（key / label / children / disabled / isLeaf?；isLeaf 不傳時按 children 有無推斷葉子態） | array | `[]` |
| show-checkbox | 是否顯示勾選框 | boolean | `false` |
| multiple | 是否多選（false 時點選互斥） | boolean | `false` |
| expand-on-click-node | 點按節點本體是否觸發展開 | boolean | `true` |
| default-expanded-keys | 初始展開鍵（非受控） | array | `[]` |
| expanded-keys | 展開鍵（傳陣列受控） | array | — |
| default-selected-keys | 初始選取鍵 | array | `[]` |
| selected-keys | 選取鍵（傳陣列受控） | array | — |
| default-checked-keys | 初始勾選鍵 | array | `[]` |
| checked-keys | 勾選鍵（傳陣列受控） | array | — |
| check-strictly | 父子不聯動 | boolean | `false` |
| disabled | 整樹停用 | boolean | `false` |
| max-height | 容器最大高度（數字補 px；設定時啟用 scroll-view） | number / string | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onExpand | 展開切換 | `{ key, expanded, expandedKeys }` |
| onSelect | 選取切換 | `{ key, node, selectedKeys }` |
| onCheck | 勾選切換 | `{ key, node, checkedKeys }` |
