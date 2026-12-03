# 빠른 시작

## 최소 페이지

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "홈",
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.axml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" onClick="onTap">클릭</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    my.showToast({ content: 'clicked' })
  },
})
```

## 명령형 서비스(message / loading)

미니프로그램에는 노드를 동적으로 마운트하는 기능이 없기 때문에, 명령형 서비스는
**마운트 포인트 컴포넌트 패턴**을 사용합니다. 페이지 axml에 host 컴포넌트를 배치하기만
하면 됩니다(배치하지 않아도 에러가 발생하지 않고, 개발 중 `console.warn`만 트리거됩니다):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onSave() {
    openLhMessage.success('저장되었습니다')
  },
  onSubmit() {
    showLhLoading({ text: '제출 중' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / 이벤트 명명 일치

모든 컴포넌트의 props와 이벤트 이름은 vue3 / react / uniapp 버전과 일대일로
일치합니다(계약의 진원은 `@lh-ui/share`의 `src/core/<component>/types.ts`).
플랫폼 간 마이그레이션은 템플릿 구문만 변경하면 됩니다. 명명 규칙:

- 속성은 항상 **kebab-case**(`label-position`, `show-word-limit`)이며, 미니프로그램
  템플릿 관행과 일치합니다
- 이벤트는 항상 **on&lt;Name&gt;**(`onClick`, `onChange`, `onClose`)입니다. 컴포넌트
  내부에서 `triggerEvent`로 발생하며, Alipay AXML은 `on` + 첫 글자 대문자로 바인딩합니다
- 불리언 속성은 미니프로그램 표기 방식을 따릅니다(`disabled`, `plain`을 적으면 true)
