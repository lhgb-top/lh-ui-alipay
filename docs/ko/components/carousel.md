# Carousel 캐러셀

가로 캐러셀: 네이티브 `swiper`로 래핑(제스처 직접 구현 없음)하고 autoplay / interval /
circular를 매핑한 뒤 change 회신을 한 곳에서 통합 수집하며, dots는 직접 그립니다
(bottom 문서 흐름 / overlay 겹침). 페이지 순번 계산은
`@lh-ui/share/lib/core/carousel/logic`를 소비합니다.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    산수 첫 페이지
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 Alipay 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: Alipay 네이티브 AXML에는 스코프 슬롯이 없어, 페이지 내용은
> 사용자가 기본 슬롯에 **네이티브 `swiper-item`을 직접 작성**합니다(패스스루 형태),
> 페이지 수는 `count`로 전달되어 직접 그린 dots에 제공됩니다 —
> web 3종의 "기본 슬롯 다중 자식 자동 페이지 계산" / uniapp의 "items 데이터 구동"과
> 다릅니다; `show-arrow`는 web 데스크톱 형태로 이 플랫폼에서는 렌더링하지 않고
> 계약 자리만 유지합니다; swiper 네이티브 이벤트는 카멜 케이스 `onChange`를 따릅니다.

## 기본 사용법

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">첫 페이지</view></swiper-item>
  <swiper-item><view class="page">둘째 페이지</view></swiper-item>
  <swiper-item><view class="page">셋째 페이지</view></swiper-item>
</lh-carousel>
```

## 자동 재생과 비순환

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">첫 페이지</view></swiper-item>
  <swiper-item><view class="page">둘째 페이지</view></swiper-item>
  <swiper-item><view class="page">셋째 페이지</view></swiper-item>
</lh-carousel>
```

## 제어(model-value)

회신 이벤트는 `bindChange`로 통일합니다(본 라이브러리의 update:model-value 하이픈 +
콜론 이벤트명을 AXML 카멜 바인딩에 사용할 수 없는 기존 방침).

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 페이지 번호(제어; 전달하지 않으면 비제어로 자동 진행) | `number` | — |
| count | 페이지 수(직접 그린 dots용; 페이지 내용은 기본 슬롯에 swiper-item 직접 작성) | `number` | `0` |
| autoplay | 자동 재생 간격 ms(0 / 미전달 = 자동 재생 안 함) | `number` | `0` |
| loop | 순환 되감기(swiper의 circular에 매핑) | `boolean` | `true` |
| indicator | 인디케이터 형태 | `"dots" \| "none"` | `'dots'` |
| indicator-position | 인디케이터 위치 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 높이 px | `number` | `200` |
| show-arrow | web 데스크톱 좌우 화살표(이 플랫폼에서는 렌더링하지 않고 계약 자리만 유지) | `boolean` | `false` |
| disabled | 비활성화(회색 표시 및 자동 재생 정지) | `boolean` | `false` |
| aria-label | 접근성 이름(미전달 시 페이지 번호 음성 안내 사용) | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 페이지 전환(autoplay / 터치 / 프로그래밍 current를 한 곳에서 통합 수집) | `{ value }` |
| input | 제어 페이지 번호 회신(model-value 전달 시 change와 함께 발생) | `{ value }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default(기본) | 캐러셀 페이지 내용: 네이티브 `swiper-item`을 직접 작성, 각 항목이 한 페이지 |

## 접근성

- 루트 요소 `aria-role="region"` + `aria-roledescription="carousel"`, 접근성 이름은
  `aria-label` 또는 페이지 번호 안내 문구에서 취하고, dots 각 점은 `aria-label="n / total"`입니다
