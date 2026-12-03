# Dropdown ドロップダウン

データ駆動メニュー（`items` prop）です。トリガーをタップすると制御下で展開し、
メニュー項目のタップは `command` イベントを発火します。

> 端末側への適応：メニューの配置は placement のプリセットクラス（純 CSS）で、
> DOM の計測は行いません；層外インターセプト層は構造的要素（インライン fixed 配置）であり、
> share には対応する BEM クラスはありません。
> hover トリガーと showAfter / hideAfter 遅延はマウスのセマンティクスであり、端末側では無視されます。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">メニューを展開</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">新規ファイル</div>
      <div class="lh-dropdown__item">ファイルをインポート</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">保存</div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>メニューを展開</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: '新規ファイル', command: 'new' },
      { label: 'ファイルをインポート', command: 'import' },
      { label: '保存', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（制御） | boolean | `false` |
| items | メニュー項目（label / command / disabled / divided） | array | `[]` |
| placement | ポップアップ位置（top / bottom / left / right および -start / -end） | string | `bottom-start` |
| trigger | トリガー方式（端末側で有効なのは click のみ） | string | `click` |
| disabled | トリガーを無効化 | boolean | `false` |
| hide-on-click | メニュー項目のタップ後に閉じる | boolean | `true` |
| max-height | メニューの最大の高さ | number / string | — |
| popper-class | ポップアップ層のカスタムクラス | string | — |
| z-index | 重ね順（未設定時はグローバル設定） | number | グローバル設定 |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onVisibleChange | 表示・非表示の変化 | `{ visible }` |
| onCommand | メニュー項目のタップ | `{ command, item, index }` |
| onClose | 閉じる | — |
