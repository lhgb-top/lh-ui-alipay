# Slider 슬라이더

주어진 수치 구간 안에서 값을 끌어서 선택하며, 눈금, 구간(듀얼 슬라이더) 및
비활성화를 지원합니다.

> value는 제어 방식: 끄는 중에는 `input` 이벤트가, 손을 떼면 `change` 이벤트가
> 발생합니다. 완전히 제어하려면 사용자가 value를 다시 써야 합니다(lh-input과
> 동일한 방식).
> 단말에는 키보드와 마우스가 없습니다. 끌기는 touch 이벤트로 처리하며,
> onTouchStart에서 트랙의 boundingClientRect를 캐시하고(createSelectorQuery),
> move는 캐시로 백분율을 계산합니다. catchTouchMove가 페이지 스크롤을
> 가로챕니다. vertical 세로 형태는 단말에서 지원하지 않습니다.

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 구간 모드

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 현재 값(range일 때 [시작, 끝], null은 min으로 수렴) | number / [number, number] | `null` |
| min | 최솟값 | number | `0` |
| max | 최댓값 | number | `100` |
| step | 보폭 | number | `1` |
| disabled | 비활성화 여부 | boolean | `false` |
| range | 구간 모드 여부(듀얼 슬라이더) | boolean | `false` |
| show-input | 우측에 현재 값 표시 여부 | boolean | `false` |
| size | 크기(small / medium / large) | string | 전역 설정 / `medium` |
| marks | 눈금({ 수치: 문구 }) | object | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 끄는 중 값 변화(v-model 통로) | `{ value }` |
| onChange | 손을 뗀 후 확정된 값 | `{ value }` |
