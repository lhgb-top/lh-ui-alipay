# Progress 진행률 표시줄

선형 진행률 표시줄: 트랙 + 채워진 구간 + 백분율 텍스트이며,
색상 / 상태 / 선 너비를 설정할 수 있습니다.

> 단말 적응: `type="circle"`은 **canvas 2d 실제 그리기**로 처리됩니다(바탕 링 +
> 진행 호, dpr 수렴 논리 좌표; 오래된 기본 라이브러리에 canvas 2d node가 없으면
> 조용히 건너뜁니다). canvas `strokeStyle`은 `var(--lh-*)`를 해석하지 않기에,
> `color` 명시 색상이 우선하고 미설정 시 status에 따라 라이트 토큰 fallback 상수를
> 취하며, **다크 모드에서 호 색상은 `.dark`에 따라 전환되지 않습니다**(다크가
> 필요하면 `color`를 명시적으로 전달). `color`는 문자열만 허용합니다(AXML은 함수
> 바인딩이 불가), 함수 형태와 `format` 커스텀 문구는 단말에서 지원하지 않고
> 텍스트는 고정적으로 백분율 정수 처리입니다.

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

백분율은 share `clampPercent`로 0-100 범위로 클램프되며, `percentage`가 100에
도달하면 상태가 자동으로 `success`로 도출됩니다.

## 커스텀 색상과 상태

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

`color` 문자열이 상태 색상보다 우선합니다; `status`를 명시적으로 지정하면
100 도달 시 자동 success 도출을 따르지 않습니다.

## 선 너비와 텍스트 숨김

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| percentage | 진행률 백분율(0-100, 클램프) | number | `0` |
| type | 유형(line / circle, circle은 canvas 2d 실제 그리기) | string | `line` |
| status | 상태(normal / success / warning / exception; 100이면 자동 success) | string | `normal` |
| color | 진행률 표시줄 색상(문자열, 함수 미지원) | string | — |
| stroke-width | 선 너비(line 형태에서는 높이 px) | number | `6` |
| width | circle 캔버스 너비(line 형태에서는 소비되지 않고 API 정렬 유지) | number | `126` |
| show-text | 백분율 텍스트 표시 여부 | boolean | `true` |

## Events

컴포넌트는 순수 표시형이며 출력 이벤트가 없습니다.
