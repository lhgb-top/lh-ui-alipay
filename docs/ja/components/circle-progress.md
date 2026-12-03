# CircleProgress 円形プログレス

環形プログレス：`<canvas type="2d">` キャンバスにトラック円とプログレス弧を描画します（share の
`drawCircleTrack` / `drawCircleArc` 純関数で直接描画、ジオメトリ / 角度換算は web 端と
同源）。テキストは絶対配置の `view` で環の中心に重ねます。純粋な制御コンポーネントで、イベントはありません。

> **プラットフォーム差異（登録）**：ミニプログラムのテンプレートは SVG をサポートしません（share の `__svg` / `__track` /
> `__arc` 形態は web 端向け）。本端では canvas 2d で同一のジオメトリ換算を消費します。canvas の
> コンテキスト取得は本倉の lh-chart と同じ手法（`SelectorQuery.fields({ node: true })`）です。
> canvas 2d の `strokeStyle` は `var(--lh-*)` を解決しません：`color` /
> `track-color` を明示的に指定しない場合は明色トークンと同源のフォールバック定数を使用します（ダークモードでは canvas の弧の色は
> `.dark` に追従して切り替わらないため、ダークモード用の弧の色が必要な場合は明示的に `color` を指定してください）——lh-progress の circle 形態と
> 同じ登録内容です。`format` は関数プロパティであり、ミニプログラムのデータバインディングは関数をサポートしないため端末側では常に null となり、
> テキストは固定で小数点以下切り捨てのパーセント表示になります。

## 基本的な使い方

`model-value` 制御（0-100、自動クランプ）：

```xml
<lh-circle-progress model-value="{{50}}" />
```

## サイズと線の太さ

`size` は環の直径（px）、`stroke-width` はボーダーの太さ（px）：

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## カスタムカラー

`color` は単色文字列またはグラデーション色の配列をサポートします（配列の先頭と末尾をグラデーションの端点とします）。
`track-color` はトラックの色です：

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## 方向と開始角

`clockwise`（デフォルト true）は弧の進行方向を制御し、`start-angle` は開始角度です
（度、0 = 12 時方向、時計回りを正とする）：

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## 端点の形状とテキストの非表示

`linecap` はボーダー端点の形状（`round` / `butt` / `square`、デフォルト round）。
`show-text` で環内のデフォルトテキストを非表示にします（ルートのクラス名に `--no-text` を追加）：

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## アクセシビリティ

ルートノードに `aria-role="progressbar"` + `aria-valuenow / aria-valuemin /
aria-valuemax` の値域セマンティクス。`label` でカスタムのアクセシブル名を指定します：

```xml
<lh-circle-progress model-value="{{80}}" label="ファイルのアップロード進捗" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | プログレスの割合 0-100（制御、自動クランプ） | `number` | `0` |
| size | 環のサイズ px（直径） | `number` | `120` |
| stroke-width | ボーダーの太さ px | `number` | `6` |
| color | プログレスの色：単色またはグラデーション色の配列 | `string \| string[]` | `''` |
| track-color | トラックの色 | `string` | `''` |
| clockwise | 時計回り | `boolean` | `true` |
| start-angle | 開始角度（度、0 = 12 時方向） | `number` | `0` |
| show-text | デフォルトのパーセントテキストを表示 | `boolean` | `true` |
| format | テキストのフォーマッター（端末側は関数プロパティをサポートせず、プレースホルダー） | `null` | `null` |
| linecap | ボーダー端点の形状 | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | アクセシビリティのアクセシブル名 | `string` | `''` |

## イベントなし

本コンポーネントは純粋な表示用の制御コンポーネントであり、イベントを発火しません。
