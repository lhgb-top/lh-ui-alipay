# Step 단계

독립적인 단계 표시 노드(원 아이콘 + 제목 / 설명)로, lh-steps 데이터 구동
컨테이너와 함께 사용하거나 독립적으로 조립할 수 있습니다.

> 디바이스 측 적응: wxapp의 위치 매개변수(index / status / clickable /
> lineLast)는 컨테이너가 parent relations를 통해 내려 보냅니다. Alipay 단말의
> 컨테이너는 items 데이터 구동 단일 컴포넌트이므로(relations 등록면 없음),
> 이 컴포넌트는 **독립적인 선언형 props**를 대신 사용하며, 탭하면 select를
> 발생시켜 사용자가 컨테이너의 current를 다시 쓰도록 합니다.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">주문</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">결제</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">배송</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">수령</div></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-step title="결제" description="결제 대기" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목 | string | `''` |
| description | 설명 문구 | string | `''` |
| icon | 사용자 지정 아이콘(폴백 체인에서 최우선, 그 다음은 finish ✓ / error ✕ / 순차 번호) | string | `''` |
| index | 단계 일련 번호(0부터, 아이콘 폴백과 select 콜백 매개변수에 사용) | number | `-1` |
| status | 단계 상태(wait / process / finish / error) | string | `wait` |
| clickable | 탭 가능 여부(탭하면 select 발생) | boolean | `false` |
| line-last | 행의 마지막 항목(연결선은 --line-last 클래스로 제거) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onSelect | 탭(clickable일 때) | `{ index }` |
