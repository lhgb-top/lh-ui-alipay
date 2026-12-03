# Timeline 타임라인

시간 흐름 정보를 시각적으로 보여 줍니다. 노드 데이터는 `items` prop으로 전달합니다
(데이터 구동, 슬롯 하위 컴포넌트를 대체), 연결선과 점은 share 스타일로 그립니다;
순수 표시 컴포넌트로 이벤트가 없습니다.

> 노드 점 커스텀(dot 슬롯)은 엔드에 제공하지 않고, 통일적으로 share 스타일의
> 점을 사용합니다. 노드 시맨틱 유형: primary / success / warning / danger;
> hollow는 속이 빈 노드입니다.

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">신청 제출</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">심사 반려: 서류 누락</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">재제출 대기</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: '신청 제출', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: '심사 통과', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: '심사 반려: 서류 누락', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: '재제출 대기', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| items | 노드 데이터(timestamp / content / type / hollow) | array | `[]` |
| mode | 레이아웃 모드(left 좌측 / alternate 좌우 교대) | string | `left` |

## Events

없음(순수 표시 컴포넌트).
