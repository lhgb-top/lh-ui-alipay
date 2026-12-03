# Autocomplete 자동 완성

입력 즉시 필터링하는 자동 완성 입력 상자입니다(Ant Design Mini / TDesign 모두 제공).

> 단말 내 적응: 패널은 컴포넌트 트리 내에서 인라인 fixed style로 위치 지정을 권장합니다
> (root-portal 없음, 본 저장소 플로팅 레이어 선례와 동일) + 페이지 내 투명 오버레이;
> 위치 지정은 SelectorQuery 측정 + share popper 순수 수학(AGENTS 5.8 플로팅 레이어
> 기준)이 담당하며, 측정 실패 시 패널은 숨김 자리를 유지합니다; 선택 시 label을
> 되돌려 쓰고 change는 value를 제출합니다(share 계약). 키보드 내비게이션(상하
> 강조 / Esc / Enter)은 연결하지 않습니다: MP input에 키 이벤트가 없습니다.
> wxapp과 마찬가지로 update:model-value 이벤트는 단말에서 change로 대신합니다
> (하이픈 + 콜론은 AXML에서 바인딩할 수 없습니다).

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="북 / 상 입력해 보기" readonly />
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="입력하여 필터링"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 값(입력 상태 즉 검색어; 선택 후에는 옵션의 value) | string | `''` |
| options | 옵션(label은 표시와 입력 되돌림, value는 제출; disabled 가능) | array | `[]` |
| case-sensitive | 필터링 대소문자 구분 | boolean | `false` |
| trim | 필터링 전 검색어 trim | boolean | `true` |
| placeholder | 자리 표시자 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| open-on-focus | 포커스 즉시 추천 패널 펼치기 | boolean | `true` |
| placement | 팝업 방향 | string | `bottom` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 입력 / 선택 되돌려 쓰기 | `{ value }` |
| onSelect | 옵션 선택 | `{ value, option }` |
| onVisibleChange | 패널 표시/숨김 | `{ visible }` |
| onFocus | 입력 상자 포커스 | `{}` |
