# Countdown 카운트다운

실시간 카운트다운: 벽시계 차분 구동(백그라운드 전환 시 어긋남 없음), 제어 직접
표시와 비제어 자동 진행 두 모드를 지원하고, 포매팅 토큰 `DD / HH / mm / ss / S`를
사용합니다. 순수 로직은 `@lh-ui/share/lib/core/countdown/logic`를 소비합니다.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 Alipay 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 제어 직접 표시

회신 이벤트는 `bindChange`로 통일합니다(본 라이브러리의 update:model-value
하이픈 + 콜론 이벤트명을 AXML 카멜 바인딩에 사용할 수 없는 기존 방침).

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 남은 밀리초(제어 직접 표시: 컴포넌트가 자체 구동하지 않음) | `number` | — |
| time | 비제어 총 시간 ms(마운트 후 auto-start로 자동 진행) | `number` | — |
| format | 포매팅 문자열(토큰 `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | 비제어 모드 마운트 후 자동 시작 | `boolean` | `true` |
| millisecond | 매 프레임 갱신(밀리초 자리 표시 시 활성화 권장) | `boolean` | `false` |
| disabled | 비활성화(회색 표시 및 타이머 일시 정지) | `boolean` | `false` |
| aria-label | 접근성 이름(미전달 시 포매팅 문구 사용) | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 남은 밀리초 변화(비제어 매 단계 콜백; 제어 회신도 이 이벤트를 함께 사용) | `{ value }` |
| finish | 카운트다운 0 도달 | — |

## 접근성

- 루트 요소 `aria-role="timer"`, 접근성 이름은 `aria-label` 또는 포매팅 문구에서 취합니다
