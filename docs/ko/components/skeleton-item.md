# SkeletonItem 스켈레톤 항목

단일 뷰 스켈레톤 자리 채우기 블록(text / rect / circle 변형)으로, 필요에 따라
스켈레톤 장면을 조립해 독립적으로 사용할 수 있습니다. 세트 스켈레톤(행 + 아바타)은
lh-skeleton을 사용하세요.

> 디바이스 측 적응: 스타일은 share의 styles/skeleton을 재사용합니다(acss는
> build-styles가 skeleton 별칭으로 생성하며, lh-skeleton과 동일한 원본입니다).

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| variant | 자리 채우기 블록 모양(text / rect / circle) | string | `text` |
| animated | 애니메이션(shimmer) 활성화 여부 | boolean | `true` |
