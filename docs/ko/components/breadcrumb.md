# Breadcrumb 빵조각 내비게이션

현재 페이지의 경로를 표시하고, 이전 임의 페이지로 빠르게 돌아갑니다. 항목 데이터는
`items` prop을 따릅니다(데이터 구동, 슬롯 하위 컴포넌트를 대체).

> 링크 이동은 이벤트 구동: `to`가 있는 마지막이 아닌 항목을 탭하면
> `item-click { index, item, to }`를 발생시키며, 사용자가 직접 `my.navigateTo`를
> 실행합니다(컴포넌트는 내비게이션 API와 결합하지 않습니다).
> 말줄임표 탭 후 전체를 펼칩니다(내부 상태 expanded, 펼침 후 maxItems는 무효).

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">홈</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">이벤트 관리</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">이벤트 상세</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: '홈', to: '/pages/index/index' },
      { label: '이벤트 관리', to: '/pages/index/index' },
      { label: '이벤트 상세' },
    ],
  },
  onItemClick(e) {
    // to가 있는 마지막이 아닌 항목만 응답(마지막 항목은 현재 위치)
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## 접기

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

접기 규칙: 첫 항목 + 말줄임표 + 마지막 `maxItems - 1`개 항목; 2 미만이면 접지 않습니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| items | 빵조각 항목 데이터(label / to) | array | `[]` |
| separator | 구분 기호 문자 | string | `/` |
| max-items | 최대 표시 항목 수(2 미만이면 접지 않음) | number | `0` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onItemClick | to가 있는 마지막이 아닌 항목 탭 | `{ index, item, to }` |
