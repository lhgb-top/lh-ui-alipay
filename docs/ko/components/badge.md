# Badge 배지

콘텐츠 우측 상단에 나타나는 배지: 숫자, 점 또는 문구.

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">메시지</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">최대치</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">점</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-badge value="12"><lh-button size="small">메시지</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">최대치</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">점</lh-button></lh-badge>
<lh-badge content="신규"><lh-button size="small">문구</lh-button></lh-badge>
```

## 의미 색상과 숨김

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

수치가 0이면 기본적으로 숨겨지고 `show-zero`가 이를 허용합니다;
`hidden`은 무조건 숨깁니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 의미 색상(default / primary / success / warning / danger / info) | string | `danger` |
| value | 배지값(숫자가 max를 초과하면 `max+`로 표시; 문자열은 그대로) | string / number | `''` |
| size | 크기(small / large; 빈 문자열이 기본) | string | — |
| max | 숫자 최대치 | number | `99` |
| is-dot | 점 형태 | boolean | `false` |
| hidden | 배지 숨김 | boolean | `false` |
| show-zero | 수치가 0일 때 표시 여부 | boolean | `false` |
| content | 커스텀 문구(value보다 우선) | string | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 표시 대상 콘텐츠 |
