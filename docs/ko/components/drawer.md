# Drawer 서랍

마스크 형태의 측면 / 전면 서랍입니다. 스크롤 관통은 `catchtouchmove`로 차단합니다.

> 포커스 트랩(focus-trap)은 DOM 의미라 이 플랫폼에서는 의미가 없습니다:
> `shouldDrawerTrapFocus` 계약은 유지되지만 무시됩니다.
> `size`를 설정하지 않으면 direction에 따라 share 사전 설정 너비 / 높이를 따릅니다.

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">서랍 제목</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">우측 서랍 콘텐츠 영역</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-button onClick="open">서랍 열기</lh-button>

<lh-drawer visible="{{visible}}" title="서랍 제목" direction="right" onClose="onClose">
  <view>콘텐츠 영역</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어) | boolean | `false` |
| title | 제목 | string | — |
| direction | 방향(right / left / top / bottom) | string | `right` |
| size | 패널 크기(width/height, 숫자는 px 보정; 미설정 시 direction에 따라 share 폴백 30%) | number / string | `30%` |
| mask-closable | 마스크 탭하여 닫기 | boolean | `false` |
| show-close | 우측 상단 닫기 버튼 표시 | boolean | `true` |
| lock-scroll | 스크롤 잠금(catchtouchmove) | boolean | `true` |
| close-on-esc | ESC 닫기(이 플랫폼에서는 무시) | boolean | `true` |
| z-index | 쌓임 순서(미설정 시 전역 설정 따름) | number | 전역 설정 |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 콘텐츠 영역 |
| footer | 하단 작업 영역 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClose | 닫기 | `{ reason }`(maskClick / close) |
