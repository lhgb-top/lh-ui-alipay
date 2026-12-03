# Avatar 아바타

아바타: 이미지, 아이콘, 텍스트 세 가지 형태이며, 로드 실패 시 자동으로 단계별로 폴백합니다.

> 플랫폼 내 차이: 이미지는 `<image mode>`를 따르며, `fit`의 `scale-down`에 완전히
> 동등한 모드가 없어 의미상 가장 가까운 aspectFit을 사용합니다(차이는 등록됨).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">水</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">墨</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="水墨"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="水墨"></lh-avatar>
</lh-space>
```

## 크기와 모양

```xml
<lh-avatar text="소" size="small"></lh-avatar>
<lh-avatar text="대" size="large"></lh-avatar>
<lh-avatar text="사각" shape="square"></lh-avatar>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| src | 이미지 주소; 비어 있을 때 순서대로 아이콘, 텍스트로 폴백 | string | — |
| alt | 이미지 로드 실패 시 대체 텍스트, 동시에 접근성 이름으로 사용 | string | — |
| icon | 아이콘 이름(src가 비어 있거나 로드 실패할 때 표시) | string | — |
| text | 텍스트 아바타 콘텐츠(첫 글자를 가져와 표시) | string | — |
| shape | 모양(circle / square) | string | `circle` |
| size | 크기(mini / small / medium / large / x-large; 빈 문자열이면 전역 설정으로 폴백) | string | 전역 설정 또는 `medium` |
| fit | 이미지 자르기 모드(contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onError | 이미지 로드 실패(컴포넌트가 자동으로 아이콘 / 텍스트로 폴백 완료) | — |
