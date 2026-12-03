# Descriptions 설명 목록

키-값 정보를 묶어 표시하는 목록입니다(plus / uniapp과 동일, 세 라이브러리의
미니프로그램 측에서는 미제공 — 본 라이브러리의 차별화 항목).

> 플랫폼 적응: `column`은 고정 prop입니다(미니프로그램에 미디어/컨테이너
> 쿼리가 없어 plus의 반응형 강등을 사용할 수 없고, 기본 3); `direction` /
> `size` 계약 필드는 이 플랫폼에서 유지하지 않습니다; dl/dt/dd는 view +
> share BEM 클래스로 교체합니다; 행 내 레이아웃은 인라인 flex + 백분율
> basis이고, 스타일은 styleToString으로 직렬화합니다.

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">사용자 정보</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">사용자 이름</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">휴대전화 번호</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">거주지</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">항저우</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-descriptions title="사용자 정보" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: '사용자 이름', value: 'lhgb' },
      { label: '비고', value: '열에 걸쳐 표시', span: 3 },
    ],
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목(전달해야 제목 영역을 렌더링) | string | — |
| column | 행당 열 수(고정 값, 반응형 강등 없음; 잘못된 값은 1로 폴백) | number | `3` |
| border | 테두리 모드 | boolean | `false` |
| items | 항목(label / value / span) | array | `[]` |

## Item 구조

| 필드 | 설명 | 타입 |
| --- | --- | --- |
| label | 라벨 | string |
| value | 내용(number는 문자열로 정규화) | string / number |
| span | 차지 열 수(column으로 클램프, 열을 넘기면 줄바꿈) | number |

## Events

컴포넌트는 순수 표시형으로 출력 이벤트가 없습니다.
