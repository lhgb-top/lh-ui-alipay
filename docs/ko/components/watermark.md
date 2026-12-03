# Watermark 워터마크

워터마크: 보호되는 콘텐츠 위를 덮는 타일 패턴 레이어(`pointer-events:none` +
선택 방지)입니다. 텍스트와 이미지 두 가지 모드가 있습니다.

> **플랫폼 내 차이(등록)**: 이 엔드는 통일적으로 **CSS 그리드 타일** 형태를
> 사용합니다(uniapp / wxapp과 동일한 기준, canvas tile 없음) — view 그리드
> 셀 + transform rotate 타일링, 타일 위치 환산은 share core의
> `layoutWatermarkCells` 순수 함수를 거치고 컨테이너 크기는
> createSelectorQuery 컴포넌트 스코프로 측정합니다; web 3개 엔드는 canvas
> dataURL 배경 타일링입니다.

## 기본 사용법

```xml
<lh-watermark content="lh-ui 패밀리" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>보호되는 콘텐츠: 워터마크가 이 영역 위에 겹쳐 표시되며 상호작용을 차단하지 않습니다.</text>
  </view>
</lh-watermark>
```

## 이미지 워터마크와 전체 화면

`image`가 `content`보다 우선합니다; `fullscreen`은 뷰포트를 덮습니다
(fixed 배치):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 워터 마크 텍스트(여러 줄은 `\n`으로 구분); image 미전달 시 유효 | `string` | `''` |
| image | 워터마크 이미지 주소; 전달 시 content보다 우선 | `string` | `''` |
| opacity | 전체 불투명도(0-1) | `number` | `0.15` |
| rotate | 타일 단위 회전 각도 | `number` | `-22` |
| gap-x | 가로 간격 px | `number` | `100` |
| gap-y | 세로 간격 px(미전달 시 gap-x 사용) | `number` | — |
| font-size | 텍스트 글자 크기 px(미전달 시 watermark.fontSize 토큰 사용) | `number` | — |
| font-color | 텍스트 색상(미전달 시 color.text.primary 토큰 사용) | `string` | — |
| z-index | 워터마크 층위(미전달 시 zIndex.normal 사용) | `number` | — |
| fullscreen | true면 전체 화면 덮기; false면 가장 가까운 배치된 부모에 절대 배치 | `boolean` | `false` |
| disabled | 워터마크 끄기(워터마크 층을 렌더링하지 않음) | `boolean` | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 보호되는 콘텐츠(워터마크가 그 위에 겹쳐 표시) |

## 접근성

워터마크 층은 `aria-hidden="true"`; 루트 노드는 `aria-role="region"` +
`aria-label`을 갖습니다.
