# Icon 아이콘

미니프로그램은 `<svg>`를 지원하지 않아, 아이콘은 **iconfont 폰트**(base64
인라인, 폰트 파일 의존 없이 자체 완결)를 따릅니다.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> 사용 전 `app.acss`에 `@lh-ui/alipay/dist/icon/iconfont.acss`를 도입해야 합니다
> (설치 문서 참조).

## 크기

`size`가 숫자이면 px로 렌더링합니다(`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## 색상

색상은 인라인 `style`을 따릅니다(ACSS에는 currentColor 상속 의미가 없어
클래스로 색을 전달할 수 없음):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| name | 아이콘명(share의 `LH_ICON_SVGS_CONST` 목록) | string | — |
| size | 크기(숫자 px) | number / string | 글꼴 크기 상속 |
| color | 색상(CSS color 값) | string | 색상 상속 |

## 설명

아이콘 원본은 `@lh-ui/share`의 `src/core/icon/svgs.ts`에 있으며, 본 저장소의
`build:iconfont`가 base64 ttf로 컴파일합니다; 새 아이콘 추가 시 share를 수정한 뒤
다시 빌드하세요.
