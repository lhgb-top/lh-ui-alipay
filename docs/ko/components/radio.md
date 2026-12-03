# Radio 라디오 버튼

선택 규칙(share `isRadioChecked` 진짜 원본): `model-value`가 해당 항목의
`value`와 `Object.is`로 같으면 선택됩니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">옵션 A(선택됨)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">옵션 B</span>
    </label>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-radio label="옵션 A" value="a" model-value="{{current}}" onChange="onChange"></lh-radio>
<lh-radio label="옵션 B" value="b" model-value="{{current}}" onChange="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 해당 항목의 값 | any | — |
| label | 레이블 문구 | string | — |
| disabled | 비활성화 | boolean | `false` |
| model-value | 현재 선택값 | any | — |
| type | 의미 유형(success / warning / error / info / danger) | string | `primary` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 레이블 외부의 커스텀 콘텐츠 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 특정 항목 선택 | `{ value }` |
