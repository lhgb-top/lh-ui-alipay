# Table 테이블

데이터 구동 테이블: `columns` 열 설정 + `data` 행 데이터, 헤더 그리드 배치, 정렬 및
필터링된 행, 가상 슬라이싱은 모두 logic 계층에서 사전 계산되어 setData로 전달됩니다.

> 플랫폼 등록: 줄무늬의 `:nth-child(even)`은 share 스타일 정제 과정에서 `--even`
> 수식 클래스로 재작성됩니다(ACSS는 `:nth-*`를 지원하지 않음), 홀짝 판정은 엔드 측
> 사전 계산으로 클래스를 보충합니다. `sorter` / `formatter` / `filterMethod` 함수형
> props는 엔드에서 지원하지 않습니다(미니프로그램 properties는 함수를 전달할 수
> 없음), 정렬은 수치 / 문자열 비교로 고정, 필터는 prop 완전 일치, 셀은
> `String(value)` 텍스트로 고정 렌더링합니다; 열 너비 끌기와 키보드 시멘틱은 엔드에
> 존재하지 않습니다. 고정 열 sticky 오프셋은 share 원본에 따라 사전 계산되며,
> 실제 부착 표현은 개발자 도구 실측을 기준으로 합니다.

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">이름</div>
        <div class="lh-table__cell lh-table__cell--center">나이</div>
        <div class="lh-table__cell">도시</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">김민수</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">항저우</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">이영희</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">상하이</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">박지훈</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">선전</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-table
  columns="{{columns}}"
  data="{{rows}}"
  row-key="id"
  onRowClick="onRowTap"
></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: '이름', width: 100 },
      { prop: 'age', label: '나이', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: '도시', width: 120 },
    ],
    rows: [
      { id: 1, name: '김민수', age: 28, city: '항저우' },
      { id: 2, name: '이영희', age: 34, city: '상하이' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

가로 스크롤은 외부 scroll-view가 담당합니다; 열 너비 숫자는 px이며, 모두 px으로
환산 가능할 때 내부가 총 너비만큼 펼쳐집니다.

## 줄무늬와 테두리

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## 정렬과 필터

```xml
<lh-table
  columns="{{sortColumns}}"
  data="{{rows}}"
  default-sort-prop="age"
  default-sort-order="asc"
  onSortChange="onSortChange"
  onFilterChange="onFilterChange"
></lh-table>
```

정렬은 탭 시 `asc → desc → 없음` 순으로 순환합니다; 필터 패널은 헤더 트리거로
열립니다(배치는 `createSelectorQuery`로 측정, 실패 시 헤더 행 아래로 폴백), 확인 /
재설정 버튼이 필터 값을 다시 기록하고 `filterChange`를 발생시킵니다. 필터 값을
제어하려면 `filtered-values` 객체를 전달합니다(prop별 인덱스).

```ts
{
  prop: 'city',
  label: '도시',
  filters: [
    { text: '항저우', value: '항저우' },
    { text: '상하이', value: '상하이' },
  ],
}
```

## 고정 열과 스크롤

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

`fixed: 'left' / 'right'`인 말단 열은 sticky 오프셋을 사전 계산합니다; `height`를
설정하면 가상 스크롤이 활성화되고(행 높이는 `row-height`), `max-height`는 높이
제한 스크롤만 제공합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 행 데이터 | array | `[]` |
| columns | 열 설정(children 설정으로 다단 헤더 구성) | array | `[]` |
| height | 고정 높이(설정 시 가상 스크롤 활성화) | number / string | — |
| max-height | 최대 높이(초과 시 스크롤) | number / string | — |
| row-height | 행 높이(가상 스크롤 개구 단위) | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | 줄무늬(--even 사전 계산 클래스) | boolean | `false` |
| border | 테두리 | boolean | `false` |
| size | 크기(default / small / large) | string | `default` |
| row-key | 행 키 필드(미지정 시 행 인덱스로 폴백) | string | `id` |
| default-sort-prop | 초기 정렬 필드 | string | — |
| default-sort-order | 초기 정렬 방향(asc / desc) | string | — |
| default-filtered-values | 초기 필터 값(prop별 인덱스) | object | `{}` |
| filtered-values | 제어되는 필터 값(객체 전달 시 제어 모드) | object | — |

## 열 설정(columns 항목)

| 필드 | 설명 | 타입 |
| --- | --- | --- |
| prop | 데이터 필드명 | string |
| label | 열 제목 | string |
| width | 열 너비(숫자는 px) | number / string |
| align | 정렬(left / center / right) | string |
| fixed | 고정 열(left / right, width 필요) | string |
| sortable | 정렬 가능 | boolean |
| filters | 열 필터 옵션(말단 열만; text / value) | array |
| filter-multiple | 필터 패널 다중 선택 여부(기본 true) | boolean |
| children | 하위 열(설정으로 다단 헤더 구성) | array |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onSortChange | 정렬 전환 | `{ prop, order }`(order가 비어 있으면 정렬 취소) |
| onFilterChange | 필터 확인 / 재설정 | `{ prop, values }` |
| onRowClick | 행 탭 | `{ row, rowIndex }` |
