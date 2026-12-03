# Highlight 강조

텍스트 강조: 키워드 기준으로 내용을 일반 텍스트와 적중 세그먼트가 교대로 오는
`segments`로 자릅니다(logic 계층에서 미리 계산, AXML은 함수를 호출할 수 없음).
적중 세그먼트는 `lh-highlight__mark` 클래스를 가진 `text` 노드, 일반 세그먼트는
순수 `text` 노드입니다. 다중 키워드, 대소문자 정규화 / 구분, 내용 잘라내기,
커스텀 적중 스타일을 지원합니다(web 3플랫폼의 `<mark>`와 시각적으로 무분기).

> **플랫폼 차이(등록)**: 이 플랫폼에는 플랫폼 특화가 없습니다 — 분할 / 클래스명 /
> 접근성 라벨은 모두 share core의 `splitByKeywords` / `getHighlightClassNames` /
> `getHighlightAria` 순수 함수를 재사용하며, 적중 세그먼트는 `text` 세그먼트를
> 반복 렌더링합니다(web 3플랫폼은 `<mark>` 사용).

## 기본 사용법

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## 다중 키워드

`keywords`는 배열 형태를 지원하며, 같은 위치에서 여러 키워드가 적중할 때 가장
긴 매칭을 취합니다:

```xml
<lh-highlight content="{{longText}}" keywords="{{['두 혈통', '8개 레포 동시 출시']}}" />
```

## 대소문자 구분

기본은 대소문자 정규화(적중 세그먼트는 원본 텍스트를 그대로 출력)이며,
`case-sensitive`를 켜면 엄격하게 매칭합니다:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## 커스텀 적중 스타일

`highlight-class` / `highlight-style`을 적중 세그먼트로 전달합니다
(`lh-highlight__mark` 클래스 뒤에 추가):

```xml
<lh-highlight
  content="{{longText}}"
  keywords="두 혈통"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## 내용 잘라내기

`max-length`(>0)가 내용을 먼저 자르고 말줄임표를 추가한 뒤 분할합니다
(말줄임표 위치가 안정적이며 키워드 분포에 따라 흔들리지 않음):

```xml
<lh-highlight content="{{longText}}" keywords="8개 레포 동시 출시" max-length="{{20}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 내용 | `string` | `''` |
| keywords | 강조 키워드(문자열 또는 배열) | `string \| string[]` | `[]` |
| case-sensitive | 대소문자 구분(기본은 정규화 매칭) | `boolean` | `false` |
| highlight-class | 적중 세그먼트 커스텀 클래스명(`lh-highlight__mark`에 추가) | `string` | `''` |
| highlight-style | 적중 세그먼트 커스텀 인라인 스타일 | `string` | `''` |
| max-length | 내용 최대 길이(>0이면 잘라내고 말줄임표 추가 뒤 분할) | `number` | `null` |
| highlight-label | 접근성 라벨(미전달 시 내용 앞 40자 요약 사용) | `string` | `''` |

## 이벤트 없음

이 컴포넌트는 순수 표시 컴포넌트로 이벤트를 발생시키지 않습니다.

## 접근성

루트 노드는 `aria-role="text"` + `aria-label`이며 기본적으로 내용 앞 40자 요약을
사용하고 `highlight-label` 커스텀이 우선합니다; 전체에서 적중이 없으면 루트 클래스에
`--plain`이 추가됩니다(장식 없음).
