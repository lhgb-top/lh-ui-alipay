# TimePicker 시간 선택기

시간을 선택할 때 사용합니다. 값의 형태는 format으로 포맷팅된 시간 **문자열**입니다
(예: `09:30:00`), 양방향 변환은 share의 parseTime / formatTime을 거칩니다.

> 표시 / 숨김 제어: 컴포넌트 자체는 `visible`을 보유하지 않고, 트리거 탭 / 마스크 /
> 취소는 이벤트만 발생시킵니다. 엔드에는 롤러 선택기 네이티브 시멘틱이 없어
> 시간 열은 탭 목록으로 표시합니다 —열 항목 탭 시 즉시 `change`를 발생시키고,
> `confirm`이 최종 값을 다시 보냅니다; 열 수는 format에 등장하는 HH / mm / ss
> 토큰이 결정합니다. share의 isRange(시간대 선택)와 비활성화 콜백 함수 계약은
> 엔드에 노출하지 않습니다; 범위 선택은 두 개의 time-picker 조합으로 구현합니다.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">시</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">분</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">초</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>취소</span>
          <span>확인</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="시간을 선택해 주세요"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 패널 표시 여부(제어) | boolean | `false` |
| value | 바인딩 값(format으로 포맷팅된 시간 문자열) | string | — |
| format | 포맷 문자열(등장하는 HH / mm / ss 토큰이 패널 열을 결정) | string | `HH:mm:ss` |
| size | 크기(small / medium / large) | string | `medium` |
| disabled | 비활성화 여부 | boolean | `false` |
| clearable | 초기화 가능 여부 | boolean | `false` |
| placeholder | 플레이스홀더 문구(미전달 시 언어 팩 '시간을 선택해 주세요' 사용) | string | — |
| hour-step | 시간 step | number | `1` |
| minute-step | 분 step | number | `1` |
| second-step | 초 step | number | `1` |
| z-index | 층위(미설정 시 전역 설정 사용) | number | 전역 설정 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 열 항목 탭(실시간 선택) / 초기화 | `{ value }` |
| onConfirm | 확인 버튼 탭(패널의 현재 선택) | `{ value }` |
| onClear | 초기화 버튼 탭 | — |
| onVisibleChange | 표시 / 숨김 변화 | `{ visible }` |
| onClose | 닫기(마스크 / 취소) | `{ reason }`(maskClick / cancel) |
