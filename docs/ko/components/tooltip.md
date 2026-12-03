# Tooltip 툴팁

가벼운 텍스트 풍선으로, 콘텐츠는 `content` prop으로 전달합니다. 표시는 완전히
제어됩니다.

> 플랫폼 적응: 배치는 placement 사전 설정 클래스(순수 CSS)이며, hover 트리거와
> showDelay/hideDelay는 마우스 시멘틱이라 엔드에서 무시합니다.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">눌러서 힌트 표시</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">이것은 텍스트 힌트입니다</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tooltip visible="{{visible}}" content="이것은 텍스트 힌트입니다" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">눌러서 힌트 표시</lh-button>
</lh-tooltip>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어) | boolean | `false` |
| content | 텍스트 콘텐츠 | string | — |
| placement | 위치(top / bottom / left / right 및 -start/-end) | string | `top` |
| trigger | 트리거 방식(엔드에서는 click만 유효) | string | `click` |
| effect | 테마(dark / light) | string | `dark` |
| max-width | 최대 너비 | number / string | — |
| show-delay | 표시 지연 ms(엔드에서는 즉시 적용으로 간소화, 계약은 유지) | number | — |
| hide-delay | 숨김 지연 ms(엔드에서는 즉시 적용으로 간소화, 계약은 유지) | number | — |
| disabled | 비활성화 | boolean | `false` |
| z-index | 층위(미설정 시 전역 설정 사용) | number | 전역 설정 |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거(콘텐츠는 content prop 사용) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onVisibleChange | 표시 / 숨김 변화 | `{ visible }` |
| onClose | 닫기 | — |
