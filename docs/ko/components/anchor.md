# Anchor 앵커

스크롤 컨테이너 내의 내비게이션 링크로, 현재 섹션을 강조하고 탭 시 이동을 지원합니다
(TDesign Indexes / Anchors 동일류).

> 단말 내 적응(헤더 주석에 등록됨, 실측은 추후 보완): 오프셋은 `my.createSelectorQuery()`(페이지
> 스코프)가 `#id`별 앵커 rect와 컨테이너 rect를 일괄 측정한 뒤 `computeAnchorOffsets`가 순수
> 계산합니다; 측정 실패 시 Infinity를 기록하여 비교가 항상 거짓이 되도록 합니다.
> `currentTop`은 `scroll-top` prop에서 가져옵니다(페이지 onPageScroll으로 되돌려 쓰기).
> 탭 이동 중 페이지 단위는 `my.pageScrollTo({ selector: '#<id>', duration })`를
> 사용하며; scroll-view 내부에서는 조상 scroll-top을 쓸 수 없어 `select` 이벤트만
> 발생시켜(목표 scrollTop 포함) 사용자가 되돌려 바인딩합니다.

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">섹션 1</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">섹션 2</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">섹션 3</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← 현재 강조 표시는 scroll-top과 앵커 오프셋으로 계산됩니다</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '섹션 1' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| items | 앵커 항목(id / title / children?; children은 계층을 나타내며 렌더링 시 평탄화 + level 들여쓰기) | array | `[]` |
| direction | 방향(vertical / horizontal) | string | `vertical` |
| scroll-top | 스크롤 위치 되돌려 쓰기(페이지 onPageScroll) | number | `0` |
| active-id | 현재 강조 앵커(제어 방식; 미전달 시 오프셋으로 계산) | string | `''` |
| container | 컨테이너 선택자(scroll-view 모드) | string | `''` |
| duration | 이동 시간(ms) | number | `300` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onSelect | 앵커 탭 | `{ id, index, scrollTop }`(scrollTop은 목표 위치, scroll-view 모드에서는 사용자가 되돌려 바인딩) |
