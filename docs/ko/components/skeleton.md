# Skeleton 스켈레톤

콘텐츠 자리 채우기: `loading`이 true일 때 아바타 자리 + 텍스트 행(shimmer 애니메이션)을
렌더링하고, 그 외의 경우 기본 슬롯의 실제 콘텐츠를 렌더링합니다.

> 단말 차이: 스켈레톤 항목은 독립된 하위 컴포넌트가 아니며, 행은 수정자 클래스 +
> 인라인 너비로 컨테이너 템플릿 안에 직접 렌더링됩니다(커스텀 컴포넌트의 중첩 단계를
> 줄이기 위해). 행 번호별 사용자 정의가 가능한 `#item` 이름 있는 슬롯은 단말에서
> 지원하지 않으며, 텍스트 행 시퀀스를 고정 렌더링하고 마지막 행은 자동으로 60%로
> 줄어듭니다.

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-skeleton></lh-skeleton>
```

## 아바타와 행 수

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar`는 원형 자리(순수 CSS 요소)를 렌더링하고, `rows`는 텍스트 행 수를
제어하며 마지막 행은 자동으로 줄어듭니다.

## 스켈레톤 ⇄ 실제 콘텐츠

```xml
<lh-button size="small" onClick="onToggle">loading 전환</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>실제 콘텐츠, loading이 false일 때 렌더링됩니다.</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| loading | 스켈레톤 표시 여부(false일 때 기본 슬롯 렌더링) | boolean | `true` |
| rows | 텍스트 행 수(마지막 행은 자동으로 �어듦) | number | `3` |
| avatar | 아바타 자리 표시 여부 | boolean | `false` |
| animated | 애니메이션(shimmer) 활성화 여부 | boolean | `true` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | `loading`이 false일 때 렌더링되는 실제 콘텐츠 |

## Events

컴포넌트는 순수 표시형으로, 출력 이벤트가 없습니다.
