# TreeSelect 트리 선택기

트리거 + 내장 lh-tree 패널의 트리 선택기입니다(TDesign / Ant Design Mini 모두
제공).

> 플랫폼 적응: share core에는 tree-select 모듈이 없어 wxapp / uniapp 엔드와
> 동일한 구조를 따릅니다(트리의 모든 순수 로직은 lh-tree가 core/tree 순수 함수를
> 소비하고, 이 컴포넌트는 복사 없이 json usingComponents 상대 경로로 내장
> lh-tree를 조합); 패널은 컴포넌트 트리 내 인라인 fixed style로 배치합니다
> (root-portal 없음) + SelectorQuery 측정 + share popper 순수 수학(너비는
> 트리거를 따름); 패널은 a:if로 제어합니다: 열 때마다 트리가 다시 마운트되며
> 현재 값을 default-*-keys 초깃값으로 사용합니다(엔드 내 트리는 비제어 상태,
> open 재구축이 곧 표시 기준). 단일 선택은 노드 탭으로 선택 후 닫습니다;
> 다중 선택 체크는 checkbox로 처리합니다(부모-자식 연동). wxapp의
> update:model-value 이벤트는 엔드에서 change로 전달됩니다.

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">화둥 / 저장</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="지역 선택"
  onChange="onChange"
></lh-tree-select>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 트리 데이터(key / label / children / disabled) | array | `[]` |
| model-value | 현재 값(단일 선택 string / 다중 선택 string[]) | string / string[] | `null` |
| multiple | 다중 선택(체크박스 표시, 부모-자식 연동) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| placeholder | 플레이스홀더 텍스트 | string | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 선택 변화 | `{ value }` |
