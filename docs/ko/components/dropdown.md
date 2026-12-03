# Dropdown 드롭다운

데이터 구동 메뉴(`items` prop)로, 트리거를 탭하면 제어 형태로 펼쳐지며 메뉴 항목
탭 시 `command` 이벤트를 발생시킵니다.

> 플랫폼 적응: 메뉴 배치는 placement 사전 설정 class(CSS 전용)이며 DOM 측정이
> 없습니다; 레이어 외부 가로채기 레이어는 구조적 요소(인라인 fixed 배치)로
> share에 해당 BEM 클래스가 없습니다. hover 트리거와 showAfter/hideAfter 지연은
> 마우스 의미라 이 플랫폼에서는 무시됩니다.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">메뉴 펼치기</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">새 파일</div>
      <div class="lh-dropdown__item">파일 가져오기</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">저장</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>메뉴 펼치기</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: '새 파일', command: 'new' },
      { label: '파일 가져오기', command: 'import' },
      { label: '저장', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어) | boolean | `false` |
| items | 메뉴 항목(label / command / disabled / divided) | array | `[]` |
| placement | 팝업 위치(top / bottom / left / right 및 -start/-end) | string | `bottom-start` |
| trigger | 트리거 방식(이 플랫폼에서는 click만 유효) | string | `click` |
| disabled | 트리거 비활성화 | boolean | `false` |
| hide-on-click | 메뉴 항목 탭 후 닫기 | boolean | `true` |
| max-height | 메뉴 최대 높이 | number / string | — |
| popper-class | 팝업 레이어 커스텀 클래스 | string | — |
| z-index | 쌓임 순서(미설정 시 전역 설정 따름) | number | 전역 설정 |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onVisibleChange | 표시 / 숨김 변화 | `{ visible }` |
| onCommand | 메뉴 항목 탭 | `{ command, item, index }` |
| onClose | 닫기 | — |
