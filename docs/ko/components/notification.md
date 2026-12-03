# Notification 알림

전역으로 알림 메시지를 표시합니다. 이 컴포넌트는 visible 기반의
**단일 알림**입니다(단말에는 마운트 지점 서비스 없음), 여러 개
겹쳐 쌓는 것은 외부에서 여러 lh-notification을 렌더링해
구현합니다.

> 표시 / 숨김 제어: 닫기 버튼 / 자동 닫기 시점(`duration`)에는
> `close` 이벤트만 발생, 실제 숨김 여부는 외부가 결정합니다(alert /
> dialog과 동일한 제어 방침). `duration=0`이면 자동 닫기
> 없음. 위치 컨테이너는 fixed 네 모서리 배치(share isTopPosition /
> isRightPosition이 붙는 방향 결정). 접근성 역할: warning / danger →
> alert, info / success → status(Alipay 음성 낭독 지원도는 실기기
> 실측을 기준으로 합니다).

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">시스템 알림</div>
        <div class="lh-notification__content">일반적인 알림 메시지입니다</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-button type="primary" data-type="info" onClick="open">일반 알림</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: '시스템 알림',
    message: '일반적인 알림 메시지입니다',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부(제어형) | boolean | `false` |
| type | 의미 유형(info / success / warning / danger) | string | `info` |
| title | 제목 | string | — |
| message | 콘텐츠 문구 | string | — |
| duration | 자동 닫기 밀리초(0이면 자동 닫기 없음) | number | `4500` |
| position | 팝업 위치(top-left / top-right / bottom-left / bottom-right) | string | `top-right` |
| show-close | 닫기 버튼 표시 여부 | boolean | `true` |
| stack | 겹쳐 쌓기 큐(비어 있지 않은 배열이면 여러 카드 모드 활성화: 같은 컨테이너에 여러 카드 렌더링, 오프셋은 측정 연동; close / click 이벤트 detail에 index 부착) | array | `[]` |
| z-index | 층수(미설정 시 전역 설정 따름) | number | 전역 설정 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClose | 닫기(닫기 버튼 탭 / 자동 닫기 시점 도달) | `{ reason }`(closeClick / timeout) |
| onClick | 카드 탭 | — |
