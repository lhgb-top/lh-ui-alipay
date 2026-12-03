# Countdown カウントダウン

リアルタイムカウントダウン：壁時計の差分で駆動（バックグラウンド切り替えでズレない）、制御された直接表示と非制御の自動進行の 2 モードをサポートします。
フォーマットトークン `DD / HH / mm / ss / S`。純粋なロジックは `@lh-ui/share/lib/core/countdown/logic` を利用します。

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 制御された直接表示

書き戻しイベントは一律 `bindChange` に集約します（本倉では update:model-value のようなハイフン +
コロンを含むイベント名を AXML のキャメルケースでバインドできないという既定の口径です）。

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 残りミリ秒（制御された直接表示：コンポーネントは自身では駆動しない） | `number` | — |
| time | 非制御の総時間 ms（マウント後に auto-start で自動進行） | `number` | — |
| format | フォーマット文字列（トークン `DD/HH/mm/ss/S`） | `string` | `'HH:mm:ss'` |
| auto-start | 非制御モードでマウント後に自動開始 | `boolean` | `true` |
| millisecond | フレームごとに更新（ミリ秒位を表示する場合は有効化を推奨） | `boolean` | `false` |
| disabled | 無効化（グレーアウトしタイマーを一時停止） | `boolean` | `false` |
| aria-label | アクセシビリティ名（未指定時はフォーマット済みテキスト） | `string` | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | 残りミリ秒の変化（非制御ではステップごとのコールバック、制御時の書き戻しもこのイベントで行う） | `{ value }` |
| finish | カウントダウンが 0 に到達 | — |

## アクセシビリティ

- ルート要素 `aria-role="timer"`、アクセシブル名は `aria-label` またはフォーマット済みテキスト
