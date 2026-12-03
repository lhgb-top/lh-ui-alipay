# TimelineItem 타임라인 항목

독립적인 타임라인 노드(점 + 타임스탬프 + 콘텐츠)로, lh-timeline 데이터 구동
컨테이너와 조합하거나 단독으로 조립합니다.

> 플랫폼 적응: wxapp의 위치 매개변수(side / isLast / mode)는 컨테이너가 parent
> relations로 전달하지만, Alipay 엔드의 컨테이너는 items 데이터 구동 단일
> 컴포넌트이므로(relations 등록면 없음), 이 컴포넌트는 **독립 선언형 props**를
> 사용합니다. 연결선과 점은 share 스타일로 그립니다(가상 요소 + 클래스명).

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">주문 생성</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">결제 완료</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">주문 종료</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">결제 완료</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">주문 종료</lh-timeline-item>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| timestamp | 타임스탬프 문구 | string | `''` |
| type | 노드 시맨틱 유형(primary / success / warning / danger; 비어 있으면 기본 주 색상) | string | — |
| hollow | 속이 빈 노드 | boolean | `false` |
| side | 노드 측면(left / right; alternate 모드는 사용 측이 계산) | string | `left` |
| mode | 컨테이너 모드(left / alternate; 계약 등록, 클래스명은 side로 표현) | string | `left` |
| is-last | 마지막 항목(연결선은 --last 클래스로 숨김) | boolean | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 노드 콘텐츠 |
| dot | 노드 점 커스텀 |
