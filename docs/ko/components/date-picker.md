# DatePicker 날짜 선택기

날짜 또는 날짜 범위를 선택할 때 사용합니다. 값의 형태는 format으로 포매팅된
**문자열**입니다(properties가 Date를 담을 수 없음): 단일 선택 `yyyy-MM-dd`,
range는 `start ~ end`, 양방향 변환은 share의 parseDate / formatDate를
따릅니다.

> 표시/숨김 제어: 컴포넌트 자체는 `visible`을 보유하지 않고, 트리거 탭 /
> 마스크 / 취소는 이벤트만 발생시킵니다. 패널은 fixed 중앙 팝업(popper 측정
> 없음), 마스크와 패널은 catchTouchMove로 스크롤 관통을 가로챕니다.
> 연/월 탐색 / 보기 전환(일 → 월 → 연) / range 절반 픽업은 컴포넌트 내부
> 상태로 외부에 노출하지 않습니다. mode=date는 날짜 탭 시 곧바로 값을 내고,
> datetime은 확인 버튼이 필요합니다(패널 시간 성분 병합).

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026년 11월</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">일</span>
          <span class="lh-date-picker-panel__weekday">월</span>
          <span class="lh-date-picker-panel__weekday">화</span>
          <span class="lh-date-picker-panel__weekday">수</span>
          <span class="lh-date-picker-panel__weekday">목</span>
          <span class="lh-date-picker-panel__weekday">금</span>
          <span class="lh-date-picker-panel__weekday">토</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">취소</span>
          <span class="lh-date-picker-panel__btn">확인</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="날짜를 선택하세요"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## 범위 선택

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

range의 value는 `2026-11-01 ~ 2026-11-05` 형태입니다; 첫 번째 탭으로 절반
상태를 강조하고, 두 번째 탭으로 정규화(start ≤ end)한 뒤 값을 냅니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 패널 표시 여부(제어) | boolean | `false` |
| value | 바인딩 값(format으로 포매팅된 문자열; range는 `start ~ end`) | string | — |
| mode | 선택 모드(date / datetime / month / year / range) | string | `date` |
| size | 크기(small / medium / large) | string | `medium` |
| disabled | 비활성화 여부 | boolean | `false` |
| clearable | 비우기 가능 여부 | boolean | `false` |
| placeholder | 플레이스홀더 문구(미전달 시 언어패 사용) | string | — |
| format | 포매팅 문자열(token yyyy / MM / dd / HH / mm / ss; 미전달 시 mode에서 유도) | string | — |
| first-day-of-week | 한 주 시작(0=일요일 … 6=토요일) | number | `0` |
| min-date | 선택 하한(value와 같은 형식) | string | — |
| max-date | 선택 상한(value와 같은 형식) | string | — |
| z-index | 층위(미설정 시 전역 설정 사용) | number | 전역 설정 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 값 변화(날짜 탭 / 비우기) | `{ value }` |
| onConfirm | 확인 버튼 탭 | `{ value }` |
| onClear | 비우기 버튼 탭 | — |
| onVisibleChange | 표시/숨김 변화 | `{ visible }` |
| onClose | 닫기(마스크 / 취소) | `{ reason }`(maskClick / cancel) |
