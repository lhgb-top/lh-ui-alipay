# Tree 트리

데이터 구동 트리: 펼침 / 선택 / 체크는 모두 키 집합으로 구동됩니다
(`expanded-keys` / `selected-keys` / `checked-keys`), 체크 연동(후대 + 조상
역추적)은 share core 순수 함수가 담당합니다.

> 플랫폼 등록: 펼침 화살표는 ▸ 문자 + `--expanded` 회전 클래스; 체크박스는
> 순수 CSS 요소입니다(`__checkbox`의 `::after` 가상 요소가 체크 / 중간 상태
> 가로 막대를 그림). 지연 로딩(load 콜백), 가상 스크롤, 키보드 내비게이션은
> 엔드에서 지원하지 않습니다(properties는 함수를 전달할 수 없음 / 키보드
> 이벤트 없음); 긴 목록은 `max-height` + scroll-view로 폴백합니다.

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">부서 A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">개발팀</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">프런트엔드</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">백엔드</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: '부서 A',
        children: [
          { key: '1-1', label: '개발팀', children: [{ key: '1-1-1', label: '프런트엔드' }] },
          { key: '1-2', label: '제품팀' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

노드 본체를 탭하면 펼침과 선택이 동시에 발생합니다(`expand-on-click-node`가
펼침 부분을 제어, 기본 true); 화살표 탭은 펼침만 전환합니다. 제어 모드에서는
`expanded-keys` / `selected-keys` / `checked-keys` 배열을 전달하고, 그렇지
않으면 컴포넌트 내부 상태를 따릅니다(`default-*`이 초깃값).

## 체크와 부모-자식 비연동

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

기본적으로 부모-자식이 연동됩니다(중간 상태는 CSS 가상 요소가 가로 막대로 그림);
`check-strictly`에서는 각 항목이 독립적인 두 상태입니다.

## 스크롤 컨테이너

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

`max-height`를 설정하면 scroll-view 세로 스크롤을 렌더링하여 긴 목록을
폴백합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 트리 데이터(key / label / children / disabled / isLeaf?; isLeaf 미전달 시 children 유무로 말단 상태 추론) | array | `[]` |
| show-checkbox | 체크박스 표시 여부 | boolean | `false` |
| multiple | 다중 선택 여부(false일 때 탭 선택이 상호 배타적) | boolean | `false` |
| expand-on-click-node | 노드 본체 탭 시 펼침 발생 여부 | boolean | `true` |
| default-expanded-keys | 초기 펼침 키(비제어) | array | `[]` |
| expanded-keys | 펼침 키(배열 전달 시 제어) | array | — |
| default-selected-keys | 초기 선택 키 | array | `[]` |
| selected-keys | 선택 키(배열 전달 시 제어) | array | — |
| default-checked-keys | 초기 체크 키 | array | `[]` |
| checked-keys | 체크 키(배열 전달 시 제어) | array | — |
| check-strictly | 부모-자식 비연동 | boolean | `false` |
| disabled | 트리 전체 비활성화 | boolean | `false` |
| max-height | 컨테이너 최대 높이(숫자는 px 보충; 설정 시 scroll-view 활성화) | number / string | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onExpand | 펼침 전환 | `{ key, expanded, expandedKeys }` |
| onSelect | 선택 전환 | `{ key, node, selectedKeys }` |
| onCheck | 체크 전환 | `{ key, node, checkedKeys }` |
