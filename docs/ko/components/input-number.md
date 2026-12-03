# InputNumber 숫자 입력

표준 숫자값만 입력할 수 있으며, 스텝 버튼, 경계 클램프, 정밀도 수렴을
지원합니다.

> value 제어: 내장 `<input>`의 onInput 콜백에서 setData로 값을 반영해
> `input` 이벤트를 발생시키며, 완전한 제어를 위해서는 사용자가 value를
> 되돌려 써야 합니다(lh-input과 동일).
> 단말에는 키보드 방향키와 마우스 길게 누름 가속이 없습니다: 스텝은
> +/− 버튼(`controls`)으로만 트리거; blur 시 범위를 벗어난 값을
> [min, max]로 클램프합니다. 입력 키보드는 `type="digit"`(소수점
> 포함)입니다.

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 경계 / 스텝 / 정밀도

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 현재값(null은 빈 값, 제어형) | number / null | `null` |
| min | 최솟값 | number | `-Infinity` |
| max | 최댓값 | number | `Infinity` |
| step | 스텝 크기 | number | `1` |
| precision | 숫자 정밀도(소수 자릿수) | number | — |
| size | 크기(small / medium / large) | string | 전역 설정 / `medium` |
| disabled | 비활성화 여부 | boolean | `false` |
| controls | +/− 컨트롤 버튼 표시 여부 | boolean | `true` |
| placeholder | 플레이스홀더 문구 | string | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 값 변화(v-model 통로) | `{ value }` |
| onChange | 값 변화(blur 수렴 / 스텝) | `{ value }` |
| onIncrease / onDecrease | 스텝 버튼 탭 | `{ value }` |
| onFocus / onBlur | 포커스 / 포커스 해제(blur 시 경계로 클램프) | `{ value }`(blur) |
