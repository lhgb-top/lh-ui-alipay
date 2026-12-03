# Popconfirm 확인 풍선

가벼운 확인 인터페이스로, dialog가 작업 흐름을 끊는 것을 피합니다.
작업 버튼은 lh-button을 재사용합니다(share styles는 `__actions` 레이아웃만 담당).

> 단말 적응: 위치는 placement 사전 정의 class(순수 CSS)이며,
> hover 트리거와 지연은 무시합니다.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">삭제</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">이 기록을 삭제하시겠습니까?</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">다시 생각해 보기</button>
        <button class="lh-button lh-button--primary lh-button--small">삭제</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="이 기록을 삭제하시겠습니까?"
  confirm-text="삭제"
  cancel-text="다시 생각해 보기"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">삭제</lh-button>
</lh-popconfirm>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어) | boolean | `false` |
| type | 어조 유형(warning / info / danger / success) | string | `warning` |
| title | 제목 | string | — |
| confirm-text | 확인 버튼 문구(미설정 시 locale 사용) | string | locale |
| cancel-text | 취소 버튼 문구(미설정 시 locale 사용) | string | locale |
| confirm-button-type | 확인 버튼 유형(primary / default …) | string | `primary` |
| placement | 위치 | string | `top` |
| trigger | 트리거 방식(단말에서는 click만 유효) | string | `click` |
| disabled | 비활성화 | boolean | `false` |
| show-icon | 어조 아이콘 표시 | boolean | `true` |
| popper-class | 레이어 커스텀 class | string | `''` |
| show-after | 표시 지연 ms(단말에서는 즉시 적용으로 단순화, 계약은 유지) | number | — |
| hide-after | 숨김 지연 ms(단말에서는 즉시 적용으로 단순화, 계약은 유지) | number | — |
| z-index | 층위(미설정 시 전역 설정 사용) | number | 전역 설정 |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onConfirm | 확인 | — |
| onCancel | 취소 | — |
| onVisibleChange | 표시/숨김 변화 | `{ visible }` |
| onClose | 닫기 | `{ reason }` |
