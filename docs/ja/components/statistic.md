# Statistic 統計数値

タイトル + 数値のプレフィックス / 値 / サフィックスの構造です。精度と 3 桁区切りは logic 層で事前に文字列として計算されます（テンプレートでは対応できないため）。

> 端末側の違い：`aria-live="polite"` の値変化の読み上げは、ミニプログラムの view におけるサポートが実測されていないため記述しません。巨大な数値は文字列の引数で扱います（`value` が string の場合は Number を経由しないため、精度が落ちません）。

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">今月の売上高</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">口座残高</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">円</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-statistic title="今月の売上高" value="{{92860}}"></lh-statistic>
```

## 精度と 3 桁区切り

```xml
<lh-statistic title="客単価" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="グループ化しない" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` は share の `safePrecision` によって [0, 100] にクランプされます。`separator` を空にするとグループ化しません。

## プレフィックス / サフィックス

```xml
<lh-statistic title="口座残高" value="{{8888}}" prefix="¥" suffix="円"></lh-statistic>
```

## 巨大な数値

```xml
<lh-statistic title="推定恒星数" value="100000000000000000000"></lh-statistic>
```

文字列の value は share の文字列フォーマット経路を通るため、精度が落ちません。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル（数値の上の行） | string | `''` |
| value | 統計数値（number または数字のみの文字列。文字列は巨大な数値を扱う） | string / number | `0` |
| precision | 小数点以下の桁数（[0, 100] にクランプ） | number | `0` |
| separator | 桁区切り（空文字列はグループ化しない） | string | `,` |
| prefix | プレフィックス（通貨記号の ¥ など） | string | `''` |
| suffix | サフィックス（単位の円 など） | string | `''` |

## Events

コンポーネントは純粋な表示型で、出力イベントはありません。
