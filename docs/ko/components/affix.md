# Affix 고정

페이지 요소를 지정한 위치에 고정합니다(TDesign / Ant Design Mini의 Sticky 동일류 컴포넌트).

> 단말 내 이중 경로(헤더 주석에 등록됨, 실측은 추후 보완): `offset-top`만이 **CSS sticky**를
> 따르고(`position: sticky; top: Npx` 인라인 매핑, 측정 없음); `offset-bottom > 0`이거나
> target을 지정하면 **정밀 모드**로 진입합니다 - ready 단계에서 자리 표시 rect를 측정해
> 기준으로 삼고, 스크롤 입력은 사용자가 `scroll-top` prop으로 되돌려 씁니다(페이지
> onPageScroll / scroll-view onScroll), share `isAffixFixed` 순수 함수에 전달합니다.
> fixed로 문서 흐름에서 이탈한 뒤 동일한 높이의 자리 표시는 인라인 style로 처리합니다
> (share에는 자리 표시 BEM이 없으므로 class를 새로 만들지 않습니다).
>
> 제한: 컴포넌트는 조상 스크롤 컨테이너를 감시할 수 없어, `scroll-top`을 바인딩하지
> 않으면 정밀 경로가 동작하지 않습니다.

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">상단 고정 요소</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">상단 고정 요소</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| offset-top | 상단 오프셋(px; 이 값만 설정 시 CSS sticky를 따름) | number | `0` |
| offset-bottom | 하단 오프셋(>0이면 정밀 모드) | number | `0` |
| disabled | 고정 비활성화 | boolean | `false` |
| scroll-top | 스크롤 위치 되돌려 쓰기(정밀 모드의 스크롤 입력, 사용자가 바인딩) | number | `0` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 고정할 콘텐츠 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onFixedChange | 고정 상태 변화 | `{ fixed }` |
