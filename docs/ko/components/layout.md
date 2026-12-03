# Layout 레이아웃 컨테이너

페이지 골격 컨테이너: `lh-layout` + `lh-header` / `lh-aside` / `lh-main` /
`lh-footer`.

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">상단 표시줄</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">메인 영역</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">하단 표시줄</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법(상-중-하)

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>상단 표시줄</lh-header>
  <lh-main>메인 영역</lh-main>
  <lh-footer>하단 표시줄</lh-footer>
</lh-layout>
```

## 측면 구조

```xml
<lh-layout>
  <lh-aside width="80">측면 바</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>상단 표시줄</lh-header>
    <lh-main>메인 영역</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| direction | 배치 방향(horizontal / vertical; Aside 포함 시 horizontal + 중첩 사용) | string | `horizontal` |

## Aside Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| width | 측면 너비(number는 px로 간주) | number / string | `300` |
| extra-class | 사용자 지정 클래스명(컨테이너 class에 병합) | string | `''` |

## Header / Main / Footer Props

세 컨테이너 컴포넌트는 동일한 props를 공유합니다; 스타일 규칙은
lh-layout의 정제 산출물에 있으며 `styleIsolation: 'shared'`로
재사용합니다.

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| extra-class | 사용자 지정 클래스명(컨테이너 class에 병합) | string | `''` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 컨테이너 콘텐츠(다섯 컴포넌트 모두 순수 슬롯 컨테이너) |
