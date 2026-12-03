# ImagePreview 이미지 미리보기

이미지 미리보기: **네이티브 API 얇은 셸로 폴백** — 이 플랫폼은 마스크 / 이미지
레이어 / 제스처 영역을 자체 그리지 않으며, 확대와 슬라이드는 `my.previewImage`
네이티브 역량에서 무료로 얻습니다; 컴포넌트 본체는 default 슬롯(트리거 래핑
자리) + `open` / `close` 메서드만 담고 있으며, API 면은 6개 플랫폼 계약과
정렬됩니다.

> **플랫폼 차이(등록)**: web 3플랫폼은 자체 그린 미리보기(portal + 제스처)를,
> 3개 미니프로그램 플랫폼은 네이티브 `previewImage` 얇은 셸로 폴백합니다
> (share core의 동일한 인덱스 산출 원본). Alipay `my.previewImage`의 `current`
> 매개변수는 **urls 인덱스(number)**이지 WeChat의 URL 문자열이 아닙니다
> (이 플랫폼 `open(index)`의 인덱스는 share `resolveImagePreviewIndex`로
> 정규화 후 직접 전달). `success` / `fail` 콜백: success → `model-value`를
> 되돌려 쓰고 `change` 이벤트를 발생시킵니다; fail → 조용히 경고하는 폴백
> (콜백 발생 시점은 Alipay 개발자 도구 실측을 기준으로 함, R3). `close()`는
> 플랫폼 차이입니다: Alipay에는 네이티브 미리보기를 닫는 프로그래밍 인터페이스가
> 없어, `close()`는 `model-value = -1`로만 설정하고 `close` 이벤트를
> 발생시킵니다. `show-index` / `show-close` / `close-on-press-overlay` /
> `swipe-duration` / `min-zoom` / `max-zoom`은 **자리 표시 속성**입니다:
> 6개 플랫폼 API 면 정렬을 위해 선언되었으나 네이티브 미리보기가 소비하지
> 않으며, 미작동으로 등록되어 있습니다.

## 기본 사용법

컴포넌트가 트리거를 감싸고(default 슬롯), 메서드로 네이티브 미리보기를 엽니다:

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">이미지 미리보기</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## 시작 인덱스 지정

`open(index)`의 인덱스는 share `resolveImagePreviewIndex`로 정규화합니다:
`loop=true`(기본값)일 때 범위를 벗어난 인덱스는 총 개수로 모듈러 되돌아가고
(음수 포함), `loop=false`일 때는 첫 / 마지막 장으로 클램프합니다:

```ts
this.selectComponent('#preview').open(2) // 3번째 이미지부터 열기
this.selectComponent('#preview').open(4) // 이미지 3장: loop이면 인덱스 1로 되돌아가고, loop이 아니면 마지막 장으로 클램프
```

## 닫기

```ts
this.selectComponent('#preview').close()
```

플랫폼 차이: Alipay에는 네이티브 닫기 API가 없어, `close()`는 제어 상태만
되돌려 씁니다(`model-value = -1`) 그리고 `close` 이벤트를 발생시키며, 등록은
컴포넌트 헤더 주석에 있습니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| images | 이미지 주소 목록 | `string[]` | `[]` |
| model-value | 현재 인덱스(제어; -1 = 닫힘) | `number` | `-1` |
| loop | 순환 페이지 넘기기 | `boolean` | `true` |
| show-index | 인덱스 표시(자리 표시, 네이티브 미리보기가 소비하지 않음) | `boolean` | `true` |
| swipe-duration | 슬라이드 애니메이션 시간 ms(자리 표시, 네이티브 미리보기가 소비하지 않음) | `number` | `300` |
| close-on-press-overlay | 마스크 탭하여 닫기(자리 표시, 네이티브 미리보기가 소비하지 않음) | `boolean` | `true` |
| show-close | 닫기 버튼 표시(자리 표시, 네이티브 미리보기가 소비하지 않음) | `boolean` | `true` |
| min-zoom | 두 손가락 확대 하한(자리 표시, 네이티브 미리보기가 자체 확대 관리) | `number` | `1` |
| max-zoom | 두 손가락 확대 상한(자리 표시, 네이티브 미리보기가 자체 확대 관리) | `number` | `3` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 네이티브 미리보기 열기 성공 시 발생(open 성공 경로) | `{ index: number }` |
| close | `close()` 호출 시 발생 | `{}` |

## 메서드

`selectComponent`로 컴포넌트 인스턴스를 얻은 뒤 호출합니다:

| 메서드 | 설명 | 매개변수 |
| --- | --- | --- |
| open | 네이티브 미리보기 열기, 인덱스 정규화(기본 0; loop 되돌아가기 / 비순환 클램프) 후 `my.previewImage` 호출, 성공 시 `model-value`를 되돌려 쓰고 `change` 발생 | `index?: number` |
| close | 닫기(플랫폼 차이: 네이티브 닫기 API 없음, `model-value = -1`로 설정하고 `close` 발생) | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 래핑 자리(탭 로직은 사용자가 바인딩, 컴포넌트가 가로채지 않음) |
