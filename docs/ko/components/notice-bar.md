# NoticeBar 공지 표시줄

가로 알림 막대: 전광판 스크롤 안내(`mode="roll"`) 또는 정지 표시
(`mode="none"`), 왼쪽 알림 아이콘 + 닫기 버튼, `\n`으로 구분한 여러
줄일 때 항목별로 순환합니다. 스크롤 기하(오버플로 여부, 시간 환산,
이어짐 루프 복제 수, 첫 재생 지연)는 전부 share 순수 함수이며;
단말에서는 `setData`로 `transform: translateX` 프레임 스텝을
구동합니다(미니프로그램 CSS animation의 재시작 / 순환은 제어
불가).

> **플랫폼 차이(등록)**: 스크롤 변위는 share 계약의 '오른쪽 끝 진입 →
> 왼쪽 끝 이탈'로 편성(1회 거리 = 콘텐츠 너비 + 컨테이너 너비, 시간은
> share `noticeRollDurationMs`로 환산), 프레임 스텝 ≈ 30fps(단말 성능
> 타협); 스크롤 상태 문구는 먼저 setData로 share `noticeLoopText`의
> 복제 형태를 적용(렌더링 콜백 확인 후 콘텐츠 너비 재측정). 측정
> 어느 단계라도 실패 → 정지 표시(저하 경로는 반드시 유지). `replay`
> 이벤트는 매 루프 반복 재생 시 발생(여러 줄일 때 순환 신호);
> 닫기는 단말 내 일회성 상태(`close` 이벤트 + 숨김, props 변화 시
> 복원).

## 기본 사용법

```xml
<lh-notice-bar text="가격 조정 안내: 전시장 전체 水墨 테마 컴포넌트 20% 할인부터, 이번 달 말까지."></lh-notice-bar>
```

## 여러 줄 항목별 순환

`\n`으로 구분된 문구를 항목별로 스크롤(매 루프 `replay` 후 다음
항목으로 전환, 첫 항목까지 순환):

```xml
<lh-notice-bar text="{{ '시스템 점검 안내: 오늘 밤 22:00-23:00\n새 컴포넌트가 출시되었습니다, 체험을 환영합니다' }}"></lh-notice-bar>
```

## 정지 모드

`mode="none"`은 스크롤 없음(콘텐츠 오버플로 시 스타일로 잘림):

```xml
<lh-notice-bar text="고정 공지" mode="none"></lh-notice-bar>
```

## 속도와 첫 재생 지연

`speed`는 스크롤 속도(px/s, 기본 60); `delay`는 첫 재생 지연(ms,
기본 1000):

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}"></lh-notice-bar>
```

## 왼쪽 아이콘과 닫기 버튼

```xml
<lh-notice-bar text="{{text}}" left-icon="sound" closeable="{{true}}" onClose="onNoticeClose"></lh-notice-bar>
```

```ts
Page({
  onNoticeClose() {
    // 닫기는 단말 내 숨김; props 변화(문구 교체 등) 시 표시 복원
  },
})
```

## 수동 다시 재생

`selectComponent`로 `replay()`를 호출해 순환을 초기화하고 다시
측정해 편성합니다:

```ts
this.selectComponent('#notice').replay()
```

## 접근성

루트 노드 `aria-role="region"` + `aria-label`(현재 안내 문구,
share `getNoticeBarAria` 기본).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| text | 안내 문구(`\n` 여러 줄 항목별 순환) | `string` | `''` |
| mode | 안내 모드 | `'roll' \| 'none'` | `'roll'` |
| speed | 스크롤 속도 px/s | `number` | `60` |
| delay | 첫 재생 지연 ms | `number` | `1000` |
| closeable | 오른쪽 닫기 버튼 | `boolean` | `false` |
| left-icon | 왼쪽 알림 아이콘 이름 | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| close | 닫기 버튼 탭(단말 내 숨김) | — |
| replay | 매 루프 반복 재생(여러 줄 순환 신호) | — |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| replay | 수동 다시 재생: 순환 인덱스와 단말 내 닫기 상태를 초기화, 다시 측정해 편성 |
