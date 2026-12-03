# ActionSheet 액션 시트

하단 모서리가 둥근 카드형 액션 메뉴: 목록형 `items`(인접한 동일 `group`끼리 한 그룹으로 묶음,
비활성화, 커스텀 색상 / 위험 색상), 상단 제목, 하단 취소 버튼. 표시/숨김은 제어 방식
`model-value`를 따르고(dialog와 동일한 기준), 오버레이는 인라인 fixed 레이어입니다
(share 스타일은 패널 본체만 그리며, 오버레이는 각 플랫폼의 overlay 체계가 담당),
등장/퇴장 애니메이션은 `--visible` 수정자(transform translateY)가 담당합니다.
그룹화, 비활성화, 오버레이 닫기 판정과 클래스명은 share core의 순수 함수를 따릅니다.

> **플랫폼 차이(등록)**: `update:modelValue`는 콜론이 포함된 이벤트 이름이라 AXML에서
> `on` + 카멜 케이스 형태로 바인딩할 수 없습니다(본 저장소 기등록 차이), 컴포넌트
> 계층은 여전히 `triggerEvent('update:modelValue')`를 발생시켜 6개 플랫폼의 이벤트
> 이름 계약을 유지합니다. **본 플랫폼 사용자는 `onSelect` / `onCancel`을 바인딩한
> 뒤 제어 방식으로 `model-value`를 되돌려 쓰는 것을 권장합니다**(예시는 아래
> 참조); 오버레이 닫기는 `update:modelValue`만 발생시키므로, 필요 시
> `close-on-click-mask`를 끄고 취소 버튼으로 제어 방식 닫기를 수행하세요.
> `cancel-text`는 세 가지 상태: 미전달 = 취소 버튼 렌더링(문구는 locales 폴백 사용),
> 빈 문자열 = 숨김.

## 기본 사용법

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">액션 시트 열기</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '사진 촬영', group: 'capture' },
      { name: '앨범에서 선택', group: 'capture' },
      { name: '삭제', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `선택됨 ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## 제목과 2단계 설명

```ts
items: [
  { name: '이미지 저장', subname: '원본 이미지를 앨범에 저장' },
]
```

```xml
<lh-action-sheet title="작업 선택" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## 그룹화

인접한 동일 `group`의 항목을 하나의 그룹으로 묶습니다(그룹 사이의 구분선은 스타일이
담당); `group`을 전달하지 않은 인접 항목은 동일한 기본 그룹에 포함됩니다.

## 비활성화와 커스텀 색상

`disabled`는 회색 표시되어 탭할 수 없습니다; `color: 'danger'`는 위험 색상을
따르고, 그 외 비어 있지 않은 색상값은 인라인 색상으로 적용됩니다:

```ts
items: [
  { name: '기록 비우기', color: 'danger' },
  { name: '이미지로 내보내기', color: '#2B4C7C' },
  { name: '곧 출시 예정', disabled: true },
]
```

## 취소 버튼

`cancel-text`를 전달하지 않으면 취소 버튼을 렌더링합니다(문구는 locales를 따르며
언어 패키지로 변경 가능); 빈 문자열을 전달하면 숨깁니다:

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## 오버레이와 안전 영역

`close-on-click-mask`의 기본값은 `true`입니다(오버레이 탭 시 `update:modelValue`로
닫기); `safe-area-inset-bottom`의 기본값은 `true`입니다. 스크롤 관통은
`catchTouchMove`가 차단합니다.

## 접근성

루트 노드 `aria-role="dialog"` + `aria-label`(제목을 우선, 없으면 share
폴백 식별자).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 표시/숨김(제어 방식) | `boolean` | `false` |
| items | 액션 항목 목록 | `LhActionSheetItem[]` | `[]` |
| title | 상단 제목 | `string` | `''` |
| cancel-text | 취소 버튼 문구(빈 문자열이면 숨김) | `string` | `undefined` |
| close-on-click-mask | 오버레이 탭 시 닫기 | `boolean` | `true` |
| safe-area-inset-bottom | 하단 안전 영역 여백 | `boolean` | `true` |

### LhActionSheetItem

| 필드 | 설명 | 타입 |
| --- | --- | --- |
| name | 표시 이름 | `string` |
| subname | 2단계 설명(둘째 줄 회색 텍스트) | `string` |
| disabled | 이 항목 비활성화(회색 표시, 탭 불가) | `boolean` |
| color | 텍스트 색상(`'danger'`는 위험 색상; 다른 값은 인라인 색상) | `string` |
| group | 그룹 key(동일 key의 인접 항목끼리 한 그룹으로 묶음) | `string` |

## 이벤트

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:modelValue | 제어 되돌려 쓰기(AXML에서 바인딩 불가, 등록된 차이) | `{ visible: boolean }` |
| select | 사용 가능한 항목 탭(바인딩 권장: 되돌려 쓰기 숨김 + 비즈니스 처리) | `{ index: number, name: string }` |
| cancel | 취소 버튼 탭 | 없음 |
