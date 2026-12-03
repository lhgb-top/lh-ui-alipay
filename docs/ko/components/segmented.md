# Segmented 세그먼트 선택기

최소 두 개 옵션 세그먼트의 전환 그룹으로, 페이지 내 뷰 전환에 자주
사용됩니다. 옵션은 문자열 단축 표기 또는 `{ label, value, disabled }`
객체 형태를 지원합니다.

> 키보드 방향키 내비게이션은 단말에 키보드 이벤트가 없어 구현하지
> 않습니다. 선택 슬라이더는 순수 CSS 전환입니다(share의 `--checked`
> 수식어), 템플릿은 슬라이더 요소를 추가하지 않습니다.

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">일</div>
    <div class="lh-segmented__option">주</div>
    <div class="lh-segmented__option">월</div>
    <div class="lh-segmented__option">년</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: '일', value: 'day' },
      { label: '주', value: 'week' },
      { label: '월', value: 'month', disabled: true },
      { label: '년', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 값(제어 v-model) | string / number | — |
| options | 옵션(문자열 또는 { label, value, disabled }) | array | `[]` |
| disabled | 그룹 전체 비활성화 | boolean | `false` |
| block | 컨테이너 채우기(옵션이 너비를 균등 분할) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 선택 변화(v-model 경로) | `{ value }` |
| onChange | 선택 변화 | `{ value }` |
