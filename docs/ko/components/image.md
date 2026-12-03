# Image 이미지

이미지 컨테이너: 자르기 모드, 지연 로딩, 실패 자리 표시자와 네이티브 미리보기.

> 플랫폼 내 차이: 미리보기는 `my.previewImage` 네이티브 API를 따릅니다
> (plus의 자체 그린 확대 Viewer는 teleport + document에 의존해 미니프로그램에서
> 사용 불가, 미제공); 자르기는 `<image mode>`를 따릅니다.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">alt 자리 표시자</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="산수"
  fit="cover"
></lh-image>
```

```css
/* demo-img: 컴포넌트 크기는 사용자가 지정 */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## 탭하여 미리보기와 지연 로딩

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="산수"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="산수" lazy></lh-image>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| src | 이미지 주소 | string | — |
| alt | 대체 텍스트(접근성 이름 + 로딩 실패 자리 표시 문구) | string | — |
| fit | 자르기 모드(contain / cover / fill / none / scale-down) | string | `cover` |
| preview | 탭하여 미리보기 가능 여부(my.previewImage) | boolean | `false` |
| preview-src-list | 미리보기 이미지 목록(미전달 시 [src]로 전환) | string[] | `[]` |
| lazy | 지연 로딩(`<image>` 네이티브 lazy-load) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onError | 이미지 로딩 실패(컴포넌트가 alt 자리 표시로 전환 완료) | — |
| onClick | 이미지 탭 | — |
