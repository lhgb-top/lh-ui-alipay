# Ellipsis 텍스트 생략

텍스트 생략: 여러 줄에서는 CSS `line-clamp`를 우선합니다(줄 수는
`--lh-ellipsis-rows` CSS 변수로 구동), `position="middle"`은 JS 잘라내기
(`truncateMiddle`, 전 플랫폼 동일)를 따릅니다. 펼치기 / 접기, 중간 생략,
커스텀 action 시나리오를 지원합니다(한 줄 순수 생략에는 여전히 Text 컴포넌트의
ellipsis를 사용합니다).

> **플랫폼 차이(등록)**: 이 플랫폼에는 플랫폼 특화가 없습니다 — end 위치는 ACSS가
> 지원하는 `-webkit-line-clamp`를, middle 위치는 share core의 `truncateMiddle`
> JS 잘라내기를 따르며, 잘라내기와 상태 산출은 모두 share core 순수 함수를
> 재사용합니다.

## 기본 사용법

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## 제어 펼치기

`expanded` 속성을 전달하면 제어 형태가 됩니다; `change` 이벤트는 action을
탭할 때마다 발생하며, 사용자는 이에 따라 `expanded`를 되돌려 쓸 수 있습니다:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **이벤트 바인딩 차이(등록)**: Alipay 커스텀 컴포넌트의 이벤트 바인딩 속성은
> `onChange` / `onClickaction`(`on` + 카멜 케이스 이벤트명, WeChat의
> `bind:change`가 아님)이며, 매개변수는 `e.detail.expanded`에서 취합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 내용 | `string` | `''` |
| rows | 접었을 때 보이는 줄 수(>= 1; 잘못된 값은 1로 정규화) | `number` | `1` |
| expandable | 펼치기 / 접기 action 렌더링 | `boolean` | `false` |
| expanded | 펼침 상태(제어; 전달하지 않으면 내부가 자체 관리) | `boolean` | — |
| action-text | action 문구(미전달 시 i18n ellipsis.expand / collapse 따름) | `string` | `''` |
| position | 잘라낼 위치: end는 CSS line-clamp, middle은 한 줄 JS 잘라내기 | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | 접근성 라벨(미전달 시 내용 앞 40자 요약 사용) | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 펼침 상태 변화(action 탭할 때마다) | `{ expanded: boolean }` |
| clickaction | action 탭(change와 동시에 발생) | `{}` |

## 접근성

action은 독립적인 `text` 노드(`aria-role="button"`)이며 `aria-expanded`가
펼침 상태에 따라 동기화됩니다; 루트 노드는 `aria-role="text"` + `aria-label`이며
기본적으로 내용 앞 40자 요약을 사용합니다.
