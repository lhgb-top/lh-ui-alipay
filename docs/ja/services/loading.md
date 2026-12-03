# Loading ローディングマスク

命令型サービス。フルスクリーンのマスクとスピナーを表示し、message と同じ
**マウントポイントコンポーネントパターン**を採用します。

<div class="sim-frame">
  <!-- .lh-loading は absolute/fixed のマスク。シミュレータ内ではローカルブロックへ格下げ -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">読み込み中</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## マウントポイントの読み込み

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## サービス呼び出し

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: '読み込み中' })
setTimeout(() => closeLhLoading(), 1500)

// テキストなし
showLhLoading()
closeLhLoading()
```

## Options

| Prop | 説明 | Type | Default |
| --- | --- | --- | --- |
| text | ヒントテキスト | string | — |
| background | マスクの背景色（CSS color） | string | テーマのマスク色 |
| spinner | スピナーアイコンを表示 | boolean | `true` |

## 挙動のメモ

- マスクはシングルトン: `showLhLoading` を複数回呼んでもテキスト / 背景が更新されるだけで積み重なりません
- マスクは `catchtouchmove` でスクロール貫通をブロックします（lockScroll セマンティクス）
- host が未配置でもエラーにならず、開発時の `console.warn` のみ出力します
