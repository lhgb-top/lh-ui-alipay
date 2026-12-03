# Alert 경고

페이지 내에 중요한 알림 정보를 표시하는 데 사용합니다. 의미 아이콘은 iconfont 글리프로
렌더링합니다(미니프로그램은 SVG를 지원하지 않습니다).

> `visible`는 제어 방식 속성입니다: 닫기 버튼을 탭하면 `close` 이벤트만 발생하고,
> 숨길지 여부는 외부가 결정합니다(dialog와 동일한 제어 방식 의미).

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">정보 알림 제목</div>
      <div class="lh-alert__description">설명 문구입니다</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">아웃라인 스타일</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">닫기 가능</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-alert type="success" title="성공 알림" description="설명 문구" show-icon></lh-alert>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어 방식) | boolean | `true` |
| type | 의미 유형(info / success / warning / danger) | string | `info` |
| title | 제목 | string | — |
| description | 보조 문구(기본 슬롯으로도 사용 가능) | string | — |
| closable | 닫기 가능 여부 | boolean | `false` |
| show-icon | 의미 아이콘 표시 여부 | boolean | `false` |
| plain | 옅은 색 아웃라인 스타일 여부 | boolean | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 보조 문구(description prop과 둘 중 하나를 선택) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClose | 닫기 버튼 탭 | — |
