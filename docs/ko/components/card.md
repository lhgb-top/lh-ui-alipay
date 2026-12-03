# Card 카드

정보를 집약하는 카드 컨테이너로, 제목, 로딩 스켈레톤과 탭 상태를 지원합니다.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">산수 소기</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">천지에 하루살이를 맡기고, 창해의 한 좁쌀처럼 미미하네.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-card title="산수 소기">
  <text>천지에 하루살이를 맡기고, 창해의 한 좁쌀처럼 미미하네.</text>
</lh-card>
```

## 탭 가능과 footer 슬롯

```xml
<lh-card title="탭 가능 카드" clickable onClick="onCardTap">
  <text>카드 전체를 탭하면 click 이벤트가 발생합니다.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">footer 슬롯</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## 로딩 상태

`loading`일 때 콘텐츠 영역이 세 줄 스켈레톤으로 자리를 채웁니다(share 스타일
원본의 빛줄기 스캔 애니메이션):

```xml
<lh-card title="로딩 중" loading></lh-card>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 카드 제목(extra 이름 있는 슬롯으로 제목 줄 우측 콘텐츠 결합 가능) | string | — |
| shadow | 그림자 표시 시기(always / hover / never; 미니프로그램에는 hover가 없어 hover 등급은 always로 렌더링) | string | `always` |
| clickable | 카드 전체 탭 가능(탭 시 click 발생) | boolean | `false` |
| loading | 로딩 상태: 콘텐츠 영역을 스켈레톤으로 자리 채움 | boolean | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 카드 콘텐츠 |
| extra | 제목 줄 우측 콘텐츠(title과 함께 사용 필요) |
| footer | 카드 하단 작업 영역 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 카드 전체 탭(clickable일 때만 발생) | — |
