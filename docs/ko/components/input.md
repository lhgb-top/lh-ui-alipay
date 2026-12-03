# Input 입력 상자

플로팅 label이 있는 입력 상자(상호작용은 Material 3 floating label과
일치, 각 단말 동작 통일).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">사용자 이름</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="사용자 이름을 입력하세요">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">메모</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="비활성화 상태" disabled>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-input label="사용자 이름" placeholder="사용자 이름을 입력하세요" value="{{value}}" onInput="onInput"></lh-input>
```

제어 사용법: `onInput` 콜백에서 value를 되돌려 씁니다(vue3의 v-model
의미와 동일):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## label 위치

```xml
<lh-input label="이메일" label-position="top"></lh-input>
<lh-input label="인증번호" label-position="left"></lh-input>
```

`float`(기본, 플로팅) / `top` / `left` / `right` / `bottom`을 지원합니다.

## 글자 수 카운트

```xml
<lh-input label="메모" maxlength="{{20}}" show-word-limit></lh-input>
```

## 지우기 가능 / 비활성화 / 비밀번호

```xml
<lh-input label="검색" clearable></lh-input>
<lh-input label="비밀번호" password></lh-input>
<lh-input label="읽기 전용" value="편집 불가" disabled></lh-input>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 입력값(제어형) | string | `''` |
| type | 원시 input 유형(text/number/idcard/digit) | string | `text` |
| size | 크기(mini / small / medium / large / x-large) | string | 전역 설정 또는 `medium` |
| label | label 문구 | string | — |
| label-position | label 위치 | string | `float` |
| placeholder | 플레이스홀더 문구 | string | — |
| password | 비밀번호 모드 | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 지우기 가능 | boolean | `false` |
| show-word-limit | 글자 수 카운트 표시 | boolean | `false` |
| maxlength | 최대 길이(-1은 제한 없음) | number | — |
| minlength | 최소 길이(카운트 표시용) | number | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 입력 | `{ value }` |
| onChange | 값 변화(input과 동일) | `{ value }` |
| onFocus | 포커스 | — |
| onBlur | 포커스 해제 | — |
| onClear | 지우기 버튼 탭 | — |
