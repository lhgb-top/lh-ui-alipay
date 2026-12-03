# RootPortal 포털

레이어 호스팅 기반: 레이어 콘텐츠를 뷰포트 층위에 고정하여 레이어가 상위
z-index에 덮이는 문제를 해결합니다(uniapp / wxapp의 lh-root-portal과
정렬).

> 단말 적응: Alipay 미니프로그램에는 **네이티브 root-portal 태그가
> 없습니다**(wxapp 기본 라이브러리 ≥ 2.25.2는 네이티브 `<root-portal>`로
> 페이지 트리에서 이탈): 이 단말은 항상 **페이지 내 fixed view fallback
> 형태**이며 페이지 노드 트리에서 이탈하지 않고, 층위는 z-index 모듈 할당으로
> 처리합니다(2000부터 증가, z-index prop 미전달 시 자동 할당); 부모
> overflow로 잘리는 시나리오는 단말에서 해결책이 없으므로 사용 측이 조상
> 체인에 overflow 자르기가 없도록 보장해야 합니다. 컨테이너는 고정
> pointer-events: none으로 탭이 페이지에 통과하게 하며, 각 레이어는 자신의
> 노드에서 pointer-events: auto를 복원합니다. 컨테이너 스타일은 전량 logic
> 층 인라인 style로 처리됩니다(share에는 root-portal 스타일 원본이 없고
> 구조적 요소는 class를 자체 생성하지 않음), 이 컴포넌트에는 acss 산출물이
> 없습니다.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">호스트 콘텐츠</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">호스팅된 플로팅 요소</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    플로팅 콘텐츠
  </view>
</lh-root-portal>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| z-index | 층위(0 / 미전달 시 overlay 모듈이 2000부터 증가 할당) | number | `0` |
