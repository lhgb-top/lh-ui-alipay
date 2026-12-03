# FloatingPanel 플로팅 패널

플로팅 패널: fixed 하단 스냅 패널, 헤더(또는 활성화 시 콘텐츠 영역) -touch 드래그가
손을 따라가며, 손을 놓으면 가장 가까운 닻 단계에 스냅합니다. 닻 기하(백분율 환산 /
오름차순 중복 제거 / 높이 클램프 / 최근 닻 스냅)의 원본은 share core/floating-panel에,
뷰 계층의 fixed 형태와 BEM 클래스는 share styles/floating-panel에서 옵니다.

> **플랫폼 차이(등록)**: `update:modelValue`는 콜론 + 카멜 케이스라 AXML에서
> `on` + 카멜 형태로 바인딩할 수 없습니다(본 저장소 기등록, lh-autocomplete /
> lh-color-picker 헤더 주석 참조); 컴포넌트 계층은 여전히
> `triggerEvent('update:modelValue')`로 6개 플랫폼 이벤트명 계약을 보장하고,
> 동시에 `change`(`detail: { index }`)를 AXML 바인딩 가능한 동등한 되돌려 쓰기
> 채널로 발생시킵니다 — **이 플랫폼 사용자는 `onChange` 바인딩을 권장합니다**.
> 뷰포트 높이는 `my.getSystemInfoSync().windowHeight`를 사용합니다(미니프로그램
> 환경이 아닌 경우 667로 폴백, 백분율 닻 환산 기준에만 영향). `anchors`에 빈
> 배열(기본값)을 전달하면 share 기본 닻 `[60, '40%']`로 폴백합니다.

## 기본 사용법

제어 사용법: `model-value`에 현재 스냅 단계 인덱스를 바인딩하고 `onChange`로
되돌려 씁니다:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>패널 내용(default 슬롯)</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // 빈 배열 = 미설정 → 기본 닻 [60, '40%']로 폴백
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## 커스텀 닻

닻은 숫자 px 또는 `'백분율'` 문자열(뷰포트 높이 기준 환산)이며, 내부에서 자동으로
오름차순 중복 제거합니다:

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## 드래그와 높이 이벤트

- `heightChange`(`detail: { height }`): 드래그 손 추종과 손 놓기 스냅에 따른 높이 변화;
- `change`(`detail: { index }`): 손을 놓고 스냅한 뒤의 단계 변화;
- `update:modelValue`: `change`와 동시에 발생하는 제어 되돌려 쓰기(AXML 바인딩 불가,
  상단 플랫폼 차이 등록 참조).

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## 헤더 슬롯

`header` 슬롯은 기본적으로 핸들바(`__handle`)를 렌더링하며, 커스텀할 수 있습니다:

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">드래그하세요</view>
  <view>패널 내용</view>
</lh-floating-panel>
```

## 콘텐츠 영역 드래그와 안전 영역

`content-draggable=false`이면 헤더만 드래그할 수 있습니다(콘텐츠 영역은 네이티브
스크롤을 유지); `safe-area-inset-bottom=false`으로 하단 안전 영역 여백을 끕니다:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## 비활성화

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## 접근성

루트 노드는 `aria-role="region"` + `aria-label`이며, 접근성 이름은 share
`getFloatingPanelAria` 폴백 의미("플로팅 패널 i / N 단계")를 따릅니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| anchors | 스냅 높이 배열(숫자 px 또는 `'백분율'`; 빈 배열이면 `[60, '40%']`로 폴백) | `(number \| string)[]` | `[]` |
| model-value | 현재 스냅 단계 인덱스(제어) | `number` | `0` |
| content-draggable | 콘텐츠 영역 드래그 가능(false면 헤더만 드래그) | `boolean` | `true` |
| safe-area-inset-bottom | 하단 안전 영역 여백 | `boolean` | `true` |
| disabled | 드래그 비활성화 | `boolean` | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:modelValue | 제어 되돌려 쓰기(AXML 바인딩 불가, 등록된 차이; change와 같은 시점에 발생) | `{ index: number }` |
| change | 손을 놓고 스냅한 뒤의 단계 변화(바인딩 권장) | `{ index: number }` |
| heightChange | 패널 높이 변화(드래그 손 추종 + 스냅) | `{ height: number }` |

## Slots

| 슬롯 | 설명 | 기본 콘텐츠 |
| --- | --- | --- |
| default | 패널 내용 | 없음 |
| header | 헤더 드래그 영역 | `__handle` 핸들바 |
