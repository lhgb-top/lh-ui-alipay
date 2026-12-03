# Calendar 캘린더

캘린더 뷰로, 단일 선택 / 구간 / 다중 선택 세 가지 선택 모드를 지원합니다. 값의
형태는 **문자열**입니다: single → `yyyy-MM-dd`; range → `start ~ end`;
multiple → 쉼표로 구분된 여러 날짜.

> 기본 패널 모드는 직접 평면 배치합니다(visible 기본값 true); input 모드에서
> 패널은 입력 상자 아래에 absolute로 배치되며, 표시/숨김은 `visible`이
> 제어합니다.
> 연월 내비게이션 / range의 중간 선택 상태는 컴포넌트 내부 상태이며 외부에
> 노출하지 않습니다.
> min-date / max-date가 선택 가능 범위를 구성합니다(역순 구간은 share
> normalizeCalendarSpan으로 정규화).

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">2026년 11월</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">오늘</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">일</span>
        <span class="lh-calendar__weekday">월</span>
        <span class="lh-calendar__weekday">화</span>
        <span class="lh-calendar__weekday">수</span>
        <span class="lh-calendar__weekday">목</span>
        <span class="lh-calendar__weekday">금</span>
        <span class="lh-calendar__weekday">토</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## 구간 선택

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

range의 value는 `2026-11-01 ~ 2026-11-05` 형태입니다; 첫 번째 탭으로 중간
강조 상태가 되고, 두 번째 탭 시 정규화 후 값이 나옵니다.

## 입력 상자 모드

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 바인딩값(문자열 형태, 파일 머리말 계약 참조) | string | — |
| selection | 선택 모드(single / range / multiple) | string | `single` |
| min-date | 선택 가능 하한(`yyyy-MM-dd`) | string | — |
| max-date | 선택 가능 상한(`yyyy-MM-dd`) | string | — |
| first-day-of-week | 주의 시작(0=일요일 … 6=토요일) | number | `0` |
| input-mode | 입력 상자 트리거 모드 | boolean | `false` |
| visible | 패널 표시 여부(input 모드에서 제어 방식) | boolean | `true` |
| z-index | 층위(input 모드 패널용, 미설정 시 전역 설정 따름) | number | 전역 설정 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 선택 결과 변화 | `{ value }` |
| onSelect | 날짜 탭 | `{ value, year, month, day }` |
| onVisibleChange | 표시/숨김 변화(input 모드) | `{ visible }` |
