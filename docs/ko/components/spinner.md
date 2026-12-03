# Spinner 회전 그래픽

가벼운 회전 로딩 표시(loading 서비스의 인라인 형태, Vant / TDesign 모두
독립 컴포넌트로 제공합니다).

> 디바이스 측 적응: share의 SVG 획 링은 view + border 원형 링으로 저하됩니다
> (세 변은 currentColor, 왼쪽 변은 투명 ≈ 72% 호). 회전 애니메이션은 share의
> `lh-spinner__circle` 클래스(`lh-spinner-rotate` 키프레임)를 재사용합니다.
> share 스타일에는 크기 수정자 클래스가 없으며, 지름은 `LH_SPINNER_SIZE_PX`
> 인라인 스타일로 지정합니다(mini=12 / small=14 / medium=20 / large=26 /
> x-large=40).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| size | 크기(mini / small / medium / large / x-large, 알 수 없는 값은 medium으로 폴백) | string | `medium` |
| color | 색상(기본값은 currentColor 상속) | string | — |

## Events

컴포넌트는 순수 표시형으로, 출력 이벤트가 없습니다.
