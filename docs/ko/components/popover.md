# Popover 팝오버

트리거(기본 슬롯) + 팝오버 레이어(제목 / 내용). 표시는 완전히 제어됩니다.

> 단말 적응: 위치는 placement 사전 정의 class(순수 CSS)이며 DOM 측정이 없습니다;
> hover/focus 트리거와 지연은 마우스 의미로 단말에서 무시합니다.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">탭하여 팝오버 열기</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">팝오버 제목</div>
      <div class="lh-popover__content" style="font-size: 13px;">팝오버 내용입니다</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-popover visible="{{visible}}" title="팝오버 제목" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">탭하여 팝오버 열기</lh-button>
  <view>팝오버 내용(기본 슬롯)</view>
</lh-popover>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어) | boolean | `false` |
| placement | 위치(top / bottom / left / right 및 -start/-end) | string | `top` |
| trigger | 트리거 방식(단말에서는 click만 유효) | string | `click` |
| title | 제목 | string | — |
| width | 너비 | number / string | — |
| disabled | 비활성화 | boolean | `false` |
| arrow | 화살표 표시 | boolean | `true` |
| popper-class | 레이어 커스텀 class | string | — |
| show-after | 표시 지연 ms(단말에서는 즉시 적용으로 단순화, 계약은 유지) | number | — |
| hide-after | 숨김 지연 ms(단말에서는 즉시 적용으로 단순화, 계약은 유지) | number | — |
| z-index | 층위(미설정 시 전역 설정 사용) | number | 전역 설정 |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거와 팝오버 내용(기본 슬롯 콘텐츠는 양쪽에 동시 렌더링, title이 제목으로 우선) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onVisibleChange | 표시/숨김 변화 | `{ visible }` |
| onClose | 닫기 | — |
