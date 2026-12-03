# Switch 스위치

자체 그려진 뷰 형태입니다(내장 `<switch>` 스타일로는 여러 단말에서 시각적
통일이 어려워, 자체 그려서 각 단말의 시각과 일치시킵니다).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## 문구 포함 / 상태

```xml
<lh-switch active-text="켜기" inactive-text="끄기"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| checked | 선택 상태(제어 방식) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| loading | 로딩 중(탭 불가, 회전 아이콘 표시) | boolean | `false` |
| size | 크기(mini / small / medium / large / x-large) | string | 전역 설정 또는 `medium` |
| active-text | 켜짐 문구 | string | — |
| inactive-text | 꺼짐 문구 | string | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 전환 | `{ checked }` |
