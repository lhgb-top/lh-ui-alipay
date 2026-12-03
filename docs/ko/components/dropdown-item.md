# DropdownItem 드롭다운 항목

독립적인 드롭다운 메뉴 항목(command / disabled / divided)으로, lh-dropdown 데이터
구동 컨테이너와 함께 사용하거나 자유롭게 조립할 수 있습니다.

> 플랫폼 적응: wxapp의 탭은 parent relations를 거쳐 컨테이너에 command를 전달하고
> (hideOnClick일 때 컨테이너가 자동으로 닫습니다); Alipay 플랫폼의 컨테이너는 items
> 데이터 구동 단일 컴포넌트(relations 등록면 없음)이므로, 이 컴포넌트는 독립적인
> 선언형 컴포넌트입니다: 탭 시 click { command }만 발생시키며, 사용자가 컨테이너와
> 직접 연동합니다.

<div class="sim-frame">
  <div class="lh-dropdown__item">편집</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">삭제</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">공유(비활성화)</div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">편집</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">삭제</lh-dropdown-item>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| command | 명령 값(탭 시 click 이벤트로 전달) | string / number | — |
| disabled | 비활성화 | boolean | `false` |
| divided | 구분선 표시 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 탭(비활성화 중에는 발생하지 않음) | `{ command }` |
