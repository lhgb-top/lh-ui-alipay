# Cascader カスケードセレクト

カスケードセレクト：トリガー + パネル列（タップで次レベルを展開）+ 検索結果。パネル列 / タグ / 回表示テキストはすべて logic 層で事前計算され setData に渡されます。

> 端末側の登録：ポップアップレイヤーは「レイヤー外のインターセプト層 + トリガーに対する absolute 配置」の CSS プリセット
> （DOM 計測なし）。`cascading` のホバー展開はモバイル端末に hover セマンティクスがないため、子レベルは一律**タップで展開**します。
> 複数列と検索結果は scroll-view の縦スクロールを使用します。キーボードナビゲーション（方向キー / Enter / Escape）は
> 端末側にキーボードイベントがないため実装しません。プレースホルダーの文字色はインライン色を使用します（share の `::placeholder` ルールは
> ACSS 精製時に除外されるため）。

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
          <div class="lh-cascader-panel__item"><span>江蘇</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>杭州</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>寧波</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>西湖区</span></div>
          <div class="lh-cascader-panel__item"><span>浜江区</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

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
          { value: 'ningbo', label: '寧波' },
        ],
      },
      { value: 'jiangsu', label: '江蘇' },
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

単一選択で子レベルを持つ項目をタップするとまず次レベルを展開し、最下位レベルの選択時にはじめて `input` / `change` が発火してパネルを閉じます。
`show-all-levels` が false の場合、トリガーには最下位レベルのみ回表示されます。`emit-path` が false の場合、
`input` / `change` の value は最下位レベルの値のみ出力されます。`change` のコールバック引数 `path` は選択ノードのパスです。

## 任意のレベルを選択可能

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

`check-strictly` 指定時は任意のレベルをタップすると即座に選択されます（先に展開することはありません）。

## 複数選択と折りたたみタグ

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

複数選択はタグで表示され（`collapse-tags` で先頭 + `+N` カウントに折りたたみ）、`input` の value は最下位レベルの値の配列になります。

## 検索可能

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

パネル内に検索ボックスが開きます（大文字小文字を区別しない、デフォルト上限 50 件）。検索結果は `separator` でつないだフルパスで表示されます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 選択値（単一選択はパス配列、複数選択は最下位レベルの値の配列、= 各端の modelValue） | array | `[]` |
| options | 選択肢データ（item-config によるフィールドの別名をサポート） | array | `[]` |
| size | サイズ（未指定時はグローバル設定、さらに medium にフォールバック） | string | グローバル設定 |
| disabled | 無効化するか | boolean | `false` |
| clearable | クリア可能か | boolean | `true` |
| placeholder | プレースホルダーテキスト（未指定時は言語パッケージ） | string | 言語パッケージ `cascader.placeholder` |
| readonly | 読み取り専用 | boolean | `false` |
| show-all-levels | 回表示時にすべてのレベルを表示するか | boolean | `true` |
| check-strictly | 親子を連動させない（任意のレベルを選択可能） | boolean | `false` |
| emit-path | input / change が完全なパスを出力するか | boolean | `true` |
| multiple | 複数選択 | boolean | `false` |
| cascading | ホバー展開（端末側に hover はなく、無視される） | boolean | `true` |
| separator | 区切り文字（回表示 / タグの結合） | string | `/` |
| collapse-tags | 折りたたみタグ | boolean | `false` |
| filterable | 検索可能 | boolean | `false` |
| item-config | フィールドの別名マッピング（value / label / children / disabled / leaf） | object | `{}` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | 値の同期（v-model セマンティクス、制御モードでは value を書き戻す必要あり） | `{ value }` |
| onChange | 選択 / クリア | `{ value, path }`（クリア時は `path: null`） |
