# Steps 단계 표시

사용자가 흐름에 따라 작업을 완료하도록 안내하는 내비게이션 바입니다. 단계
데이터는 `items` prop을 따릅니다(데이터 구동, 슬롯 하위 컴포넌트를 대체).
연결선은 share 스타일의 가상 요소로 그려지며, 마지막 항목은 `--line-last`
클래스로 숨겨집니다.

> 가로 줄 바꿈 시 행의 마지막 항목은 높이가 동일하다고 가정해 추정합니다
> (단말에는 DOM 측정이 없습니다). 세로 방향은 줄 바꿈이 없습니다.
> 아이콘 규칙: 사용자 지정 icon > finish 체크(✓) > error 엑스(✕) > 순차 번호.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">기본 정보 입력</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">자격 증명 자료 업로드</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">인공 심사 대기</span></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: '첫 번째 단계', description: '기본 정보 입력' },
      { title: '두 번째 단계', description: '자격 증명 자료 업로드' },
      { title: '세 번째 단계', description: '인공 심사 대기' },
      { title: '네 번째 단계', description: '개통 완료' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| current | 현재 단계 인덱스(0부터) | number | `0` |
| direction | 방향(horizontal / vertical) | string | `horizontal` |
| clickable | 단계 탭 내비게이션 가능 여부 | boolean | `false` |
| status | 모든 단계를 덮어쓰는 전체 상태(전달하지 않으면 current에서 파생) | string(wait / process / finish / error) | — |
| items | 단계 데이터(title / description / icon) | array | `[]` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 내비게이션 가능한 단계 탭(current 통로) | `{ value }` |
| onChange | 내비게이션 가능한 단계 탭 | `{ index }` |
