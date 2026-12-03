# Tabbar 탭 바

앱 수준의 하단 내비게이션입니다. 활성 항목 인덱스(제어 방식 `model-value`),
아이콘 + 문구, 배지(숫자가 99를 넘으면 99+ / 점)를 지원합니다. 높이 50px,
`fixed`로 하단에 밀착(z-index 1050, navbar보다 높고 floating-panel 및 팝업
레이어 스택보다 낮음), 하단 안전 구역 여백은 기본 활성화되어 있습니다.
활성 인덱스 클램프, 배지 포매팅, 클래스명과 접근성 라벨은 share core의
순수 함수를 따릅니다. 라우트는 통합하지 않습니다(가족 선행 사례에 따라
이벤트만 발생시키며, 내비게이션 작성법은 아래 예시를 참고하세요).

> **플랫폼 차이(등록됨)**: `update:modelValue`와 같이 콜론이 포함된 이벤트
> 이름은 AXML에서 `on` + 카멜 케이스 형태로 바인딩할 수 없습니다(본 워의
> 기존 등록 사항). 컴포넌트 계층에서는 여전히
> `triggerEvent('update:modelValue')`를 통해 6개 단말의 이벤트 이름 계약을
> 유지하면서, AXML에서 바인딩 가능한 동등한 되쓰기 통로인 `select`
> (`detail: { index }`)를 함께 발생시킵니다. **본 단말에서는 `onSelect`에
> 바인딩해 `model-value`를 되쓰는 것을 권장합니다.** 아이콘은 iconfont
> 의미 클래스를 따르며, 활성 상태 아이콘은 `activeIcon`을 우선합니다
> (`icon`으로 폴백).

## 기본 사용법

제어 방식 사용법: `model-value`에 활성 인덱스를 바인딩하고 `onSelect`로
되쓰기합니다:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: '홈', icon: 'home', activeIcon: 'home-fill' },
      { text: '주문', icon: 'order', badge: 5 },
      { text: '메시지', icon: 'message', dot: true },
      { text: '내 정보', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## 배지와 점

- `badge`가 숫자인 경우: `>99`이면 `99+`, `1-99`이면 숫자, `0` / 음수는
  렌더링하지 않습니다.
- `badge`와 `dot`을 함께 전달하면 `badge`가 우선하며, `badge: true`는 점과
  동일합니다.

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: '주문', icon: 'order', badge: 120 },   // 99+ 표시
  { text: '메시지', icon: 'message', dot: true },  // 점
  { text: '소식', icon: 'star', badge: true },   // 점(badge가 우선)
]
```

## 비활성화 항목

`disabled`는 회색으로 표시되며 탭해도 이벤트가 발생하지 않습니다:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: '홈', icon: 'home' }, { text: '이벤트', icon: 'gift', disabled: true }]
```

## 비 고정과 안전 구역

`fixed` / `placeholder` / `safe-area-inset-bottom`의 기본값은 모두 `true`입니다.
페이지 흐름 안에 끼워 넣을 때는 세 가지를 모두 끕니다:

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## 라우트 연동(참고)

tabbar는 라우터를 내장하지 않습니다. 일반적인 사용법: `onSelect`에서
인덱스에 따라 대상 페이지로 이동하고, 페이지의 `onShow`에서 `model-value`를
되써서 활성 상태를 동기화합니다.

## 접근성

루트 노드는 `aria-role="tablist"`이며, 항목은 `aria-role="tab"` +
`aria-selected`를 따릅니다. 접근 가능한 이름은 「{text}, {n}번째 항목」입니다
(활성 항목에는 「현재」가 추가되며, share `getTabbarItemAria`가 원본입니다).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 활성 항목 인덱스(제어 방식, 범위를 벗어나면 클램프, 전달하지 않으면 0) | `number` | `undefined` |
| items | 탭 항목 목록 | `LhTabbarItem[]` | `[]` |
| fixed | 하단 고정 | `boolean` | `true` |
| placeholder | fixed일 때 자리를 채워 무너짐 방지 | `boolean` | `true` |
| safe-area-inset-bottom | 하단 안전 구역 여백 | `boolean` | `true` |

### LhTabbarItem

| 필드 | 설명 | 타입 |
| --- | --- | --- |
| text | 탭 문구 | `string` |
| icon | 아이콘 이름 | `string` |
| activeIcon | 활성 상태 아이콘 이름(전달하지 않으면 icon 사용) | `string` |
| dot | 점 알림(badge와 배타적) | `boolean` |
| badge | 숫자 배지(>99이면 99+, `true`는 점과 동일) | `number \| true` |
| disabled | 해당 항목 비활성화 | `boolean` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:modelValue | 제어 방식 되쓰기(AXML에서 바인딩 불가, 등록된 차이) | `{ index: number }` |
| select | 항목 전환(바인딩을 권장하는 되쓰기 통로) | `{ index: number }` |
