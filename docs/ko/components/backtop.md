# BackTop 맨 위로

스크롤 거리가 임계값을 초과하면 나타나는 맨 위로 가기 버튼입니다(TDesign 동일류 컴포넌트).

> 단말 내 적응(헤더 주석에 등록됨): share의 `resolveScrollTarget` / `getScrollTop` /
> `backToTop` / `supportsScrollEnd`(document.querySelector / window.scrollTo /
> matchMedia 직접 연결)은 가져오지 않고 전체 삭제합니다(spec 역방향 어서션).
> 표시 여부는 `scroll-top` prop(페이지 onPageScroll으로 되돌려 쓰기)이 구동하고;
> 맨 위로 이동 중 페이지 단위는 `my.pageScrollTo({ scrollTop: 0, duration })`를
> 사용하며, 컴포넌트 내(scroll-view 모드)에서는 자체 scroll-view가 slot을 인계받아
> setData로 scroll-top을 0으로 합니다. fade 트랜지션 클래스(Vue transition 의미)는
> 가져오지 않고, 표시/숨김은 `a:if`를 따릅니다.

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">맨 위</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visibility-height | 표시 임계값(px) | number | `200` |
| duration | 맨 위로 이동 시간(ms) | number | `300` |
| target | 목표 선택자(scroll-view 모드 등록용) | string | `page` |
| scroll-top | 스크롤 위치 되돌려 쓰기(페이지 onPageScroll) | number | `0` |
| height | 트리거 높이(숫자값에 px 보충) | number / string | — |
| right | 우측 오프셋 | number | `20` |
| bottom | 하단 오프셋 | number | `20` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 버튼 탭(맨 위로 이동 동작은 사용자가 실행하거나 컴포넌트 내 scroll-view 모드가 자동 실행) | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 콘텐츠(기본값: 내장 버튼 렌더링) |
