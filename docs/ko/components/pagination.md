# Pagination 페이지 매김

데이터가 너무 많을 때 페이지 매김으로 데이터를 분해합니다. 페이지 구간(생략 포함)과
클램프는 모두 share core 순수 함수로 처리되며, 건수 전환은 Alipay 네이티브
`<picker mode="selector">`로 제공됩니다.

> 제어 / 비제어 듀얼 모드: 외부에서 `current`를 전달하면 제어로 내부 값과
> 동기화하고, 전달하지 않으면 내부 값이 렌더링을 구동합니다.
> 페이지 이동 입력은 "초안 편집 + 포커스 상실 / 확인 일회성 제출"이며,
> 빈 문자열 / 잘못된 숫자는 이동하지 않습니다.
> 앞뒤 페이지 넘기기 / 페이지 번호 버튼은 view 자체 탭 구현이며,
> 경계 비활성화는 탭 가로채기로 표현합니다.

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">총 120개</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## 전체 기능

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size는 외부 제어로 되돌려 쓰기를 권장
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| total | 데이터 총 건수 | number | `0` |
| page-size | 페이지당 건수 | number | `10` |
| current | 현재 페이지(1부터; 미전달 시 비제어) | number | — |
| page-sizes | 페이지당 건수 옵션 | array | `[10, 20, 30, 40]` |
| show-total | 총 건수 표시 여부 | boolean | `false` |
| show-size-changer | 페이지당 건수 전환(picker) 표시 여부 | boolean | `false` |
| show-jumper | 페이지 이동 입력 표시 여부 | boolean | `false` |
| simple | 컴팩트 모드 | boolean | `false` |
| disabled | 비활성화 여부 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 현재 페이지 변화(v-model 경로) | `{ value }` |
| onChange | 현재 페이지 변화 | `{ current }` |
| onSizeChange | 페이지당 건수 변화 | `{ size }` |
