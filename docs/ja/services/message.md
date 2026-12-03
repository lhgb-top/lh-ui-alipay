# Message メッセージ

命令型サービス。ミニプログラムはノードを動的にマウントできないため、**マウントポイント
コンポーネントパターン**を採用します（uniapp の D-3 決定と同じ）。ページに
`<lh-message-host />` を一つ配置し、サービス呼び出しがメッセージをキューに push して
描画します。

<div class="sim-frame">
  <!-- コンテナクラスは fixed 配置。シミュレータ内では通常フローへ格下げ -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">保存しました</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">入力内容をご確認ください</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">操作に失敗しました</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## マウントポイントの読み込み

```xml
<!-- ページの axml に一つ配置するだけ -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## サービス呼び出し

```ts
import { openLhMessage } from '@lh-ui/alipay'

// 完全なオプション
const close = openLhMessage({ type: 'success', content: '保存しました', duration: 3000 })

// ショートカットメソッド
openLhMessage.success('保存しました')
openLhMessage.warning('ご注意ください')
openLhMessage.error('操作に失敗しました')
openLhMessage.info('お知らせ')
openLhMessage.danger('危険な操作')
openLhMessage.loading('読み込み中')  // デフォルトで自動閉じしない
```

## 常駐メッセージ（手動で閉じる）

```ts
openLhMessage({ type: 'info', content: 'x を押して閉じる', showClose: true, duration: 0 })
```

## Options

| Prop | 説明 | Type | Default |
| --- | --- | --- | --- |
| type | セマンティックタイプ（success / warning / error / info / danger / loading） | string | `info` |
| content | テキスト | string | — |
| duration | 自動閉じまでのミリ秒。`0` で自動閉じしない | number | `3000`（loading は `0`） |
| showClose | 閉じるボタンを表示 | boolean | `false` |
| offset | 上端からのオフセット px | number | `20` |
| onClose | 閉じたときのコールバック | () => void | — |

## 挙動のメモ

- キューの上限は 5 件（share の `LH_MESSAGE_MAX_DEFAULT`）。超過時は最新を保持し、
  切り捨てられた項目の `onClose` が発火します
- host が未配置でもエラーにならず、開発時の `console.warn` のみ出力します
  （host の配置を促すヒント）
- 自動閉じのタイマーは host コンポーネントが管理します（ページ破棄時にコンポーネントと
  一緒に回収されます）
