# CircleProgress 원형 진행률

원형 진행률: `<canvas type="2d">` 캔버스가 트랙 원과 진행 호를 그립니다(share의
`drawCircleTrack` / `drawCircleArc` 순수 함수로 직접 그리기, 기하 / 각도 환산은
web 플랫폼과 같은 소스), 글자는 절대 위치 `view`로 원 중심에 겹쳐 표시합니다.
순수 제어 컴포넌트로 이벤트가 없습니다.

> **플랫폼 차이(등록)**: 미니프로그램 템플릿은 SVG를 지원하지 않아(share의
> `__svg` / `__track` / `__arc` 형태는 web 플랫폼용), 이 플랫폼은 canvas 2d로
> 동일한 기하 환산을 소비합니다; canvas 컨텍스트 획득 경로는 본 라이브러리
> lh-chart와 정렬합니다(`SelectorQuery.fields({ node: true })`).
> canvas 2d의 `strokeStyle`은 `var(--lh-*)`을 해석하지 않습니다: `color` /
> `track-color`를 명시적으로 전달하지 않으면 라이트 토큰과 같은 소스의 폴백
> 상수를 사용합니다(다크 모드에서 canvas 호 색상이 `.dark`에 따라 전환되지
> 않으므로, 다크 호 색상이 필요하면 `color`를 명시적으로 전달하세요) —
> lh-progress circle 형태와 동일한 등록입니다. `format`은 함수 속성으로
> 미니프로그램 데이터 바인딩이 지원하지 않아 이 플랫폼에서는 항상 null이며,
> 문구는 고정 정수 퍼센트 기호입니다.

## 기본 사용법

`model-value` 제어(0-100, 자동 클램프):

```xml
<lh-circle-progress model-value="{{50}}" />
```

## 크기와 선 너비

`size`는 원 지름(px), `stroke-width`는 테두리 너비(px):

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## 사용자 정의 색상

`color`는 단일 색 문자열 또는 그래디언트 색 배열(배열 양 끝을 그래디언트
끝점으로 사용)을 지원하고, `track-color`는 트랙 색상입니다:

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## 방향과 시작 각도

`clockwise`(기본 true)는 호 진행 방향을 제어하고, `start-angle`은 시작 각도입니다
(도, 0 = 12시 방향, 시계 방향이 양수):

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## 끝점 모양과 문구 숨기기

`linecap`은 테두리 끝점 모양(`round` / `butt` / `square`, 기본 round)이고,
`show-text`는 원 내부 기본 문구를 끕니다(루트 클래스에 `--no-text` 추가):

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## 접근성

루트 노드 `aria-role="progressbar"` + `aria-valuenow / aria-valuemin /
aria-valuemax` 값 범위 의미; `label`이 사용자 정의 접근성 이름을 제공합니다:

```xml
<lh-circle-progress model-value="{{80}}" label="파일 업로드 진행률" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 진행률 퍼센트 0-100(제어, 자동 클램프) | `number` | `0` |
| size | 원 크기 px(지름) | `number` | `120` |
| stroke-width | 테두리 너비 px | `number` | `6` |
| color | 진행 색: 단일 색 또는 그래디언트 색 배열 | `string \| string[]` | `''` |
| track-color | 트랙 색상 | `string` | `''` |
| clockwise | 시계 방향 | `boolean` | `true` |
| start-angle | 시작 각도(도, 0 = 12시 방향) | `number` | `0` |
| show-text | 기본 퍼센트 문구 표시 | `boolean` | `true` |
| format | 문구 포매터(이 플랫폼은 함수 속성 미지원, 자리만 유지) | `null` | `null` |
| linecap | 테두리 끝점 모양 | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | 접근성 이름 | `string` | `''` |

## 이벤트 없음

이 컴포넌트는 순수 제어 표시 컴포넌트로 이벤트를 발생시키지 않습니다.
