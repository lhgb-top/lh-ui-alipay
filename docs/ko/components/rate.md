# Rate 평점

평점 컴포넌트입니다. 별 모양 glyph는 iconfont 폰트 노드이며, full / half /
empty 세 가지 상태는 share BEM 색상 class로 표현됩니다.

> value는 제어됩니다: 별을 탭하면 `input` / `change` 이벤트가 발생하여
> 외부에서 되돌려 씁니다.
> 반 별 판정: allowHalf일 때 탭 지점의 별 요소 중간점에 대한 상대 위치
> (createSelectorQuery로 `.lh-rate__star` 노드 사각형 측정)에 따라 정수
> 또는 반 별을 결정합니다; 측정 실패 시 정수 별로 fallback합니다.
> texts[] 별마다 문구는 단말에서 지원하지 않으며, 점수 텍스트는 언어 팩
> "{n}개의 별"을 따르고 score-template로 덮어쓸 수 있습니다.

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5개의 별</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 반 별 + 점수 텍스트

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 현재 점수(제어) | number | `0` |
| max | 별 개수 상한 | number | `5` |
| allow-half | 반 별 허용 여부 | boolean | `false` |
| readonly | 읽기 전용 여부 | boolean | `false` |
| disabled | 비활성화 여부 | boolean | `false` |
| show-text | 점수 텍스트 표시 여부 | boolean | `false` |
| score-template | 점수 텍스트 템플릿('{n}개의 별' 형태) | string | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 점수 변화(v-model 경로) | `{ value }` |
| onChange | 점수 변화 | `{ value }` |
