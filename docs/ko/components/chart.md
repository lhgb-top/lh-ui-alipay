# Chart 차트

통계 차트(bar 막대 / line 꺾은선 / pie 원 / donut 도넛), 범례를 탭하여 시리즈 /
부채의 표시를 전환하고, 터치로 tooltip을 표시합니다(TDesign / Ant Design Mini
모두 제공).

> 플랫폼 적응: 기하 / 눈금 / 적중 판정 / 포매팅은 모두 share의 `core/chart` 순수
> 함수를 사용합니다; canvas 그리기 계층은 `<canvas type="2d">`로 동일한 기하 path
> 문자열을 소비합니다(파싱 후 직접 그리기, Path2D에 의존하지 않음 — Alipay canvas
> 2d 컨텍스트의 Path2D 지원도는 실측하지 않았습니다, R3); 테마 색상은 숨겨진 탐침
> view의 computedStyle으로 `var(--lh-chart-*)` 토큰을 해석합니다(실패 시 토큰과
> 같은 소스의 색 팔레트로 폴백, 탐침 API 지원도는 R3 실기기 검증 항목);
> `wx.nextTick` → `setTimeout(0)`; 등장 애니메이션 requestAnimationFrame은
> canvas 노드로 구동합니다(미지원 시 setTimeout 16ms로 강등);
> --lh-chart-bar-radius 막대 둥근 모서리는 v1에서 그리지 않습니다(막대 직각).

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>매출</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>지출</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      canvas 2d 캔버스(실기기 렌더링)
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">데이터 없음</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 차트 유형(bar / line / area / pie / donut) | string | `line` |
| data | 데이터(labels 범주 라벨 + series 데이터 시퀀스) | object | `{ series: [] }` |
| height | 캔버스 높이(px, 너비는 컨테이너 100%를 따름) | number | `320` |
| animated | 등장 애니메이션(canvas rAF 구동) | boolean | `true` |
| show-legend | 범례 표시(탭으로 표시 전환) | boolean | `true` |
| show-tooltip | 터치 tooltip | boolean | `true` |
| smooth | line / area: 꺾은선 부드럽게(단조 세제곱 베지어) | boolean | `false` |
| stack | bar / area: 누적 형태 | boolean | `false` |
| inner-radius | pie: 내반경 비율(0은 속이 찬 원, donut은 기본 0.6으로 낮춤) | number | `0` |
| empty-text | 빈 데이터 상태 문구(빈 문자열이면 언어패 chart.empty 사용) | string | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onSelect | 손을 뗄 때 적중 데이터 제출 | `{ label, seriesName, value, x, y }` |
