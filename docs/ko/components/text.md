# Text 텍스트

타이포그래피 급 / 시맨틱 색상 / 불린 수식 / 생략 / 복사를 갖춘 텍스트 컴포넌트입니다
(Ant Design Mini / Vant / TDesign 모두 제공).

> 플랫폼 적응: view에는 텍스트 장식 렌더링 능력이 없어, underline 수식은 logic
> 계층의 인라인 style로 `<text>` 콘텐츠 노드에 적용됩니다; copyable은 `copy-text`를
> 복사 내용 출처로 사용합니다(MP는 슬롯 텍스트를 탐지할 수 없음),
> 복사는 `my.setClipboard`를 거치며 성공 후 문구가 잠시 '복사됨'으로 바뀝니다.

<div class="sim-frame">
  <div class="lh-text lh-text--h1">h1 급 제목 텍스트</div>
  <div class="lh-text lh-text--h2">h2 급 제목 텍스트</div>
  <div class="lh-text lh-text--p">본문 텍스트(p 급).</div>
  <div class="lh-text lh-text--caption">설명 텍스트(caption 급).</div>
  <div class="lh-text lh-text--secondary">보조 텍스트</div>
  <div class="lh-text lh-text--success">성공 텍스트</div>
  <div class="lh-text lh-text--warning">경고 텍스트</div>
  <div class="lh-text lh-text--danger">위험 텍스트</div>
  <div class="lh-text lh-text--strong">굵은 텍스트</div>
  <div class="lh-text lh-text--underline">밑줄 텍스트</div>
  <div class="lh-text lh-text--mark">마크 텍스트</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">비활성화 텍스트</div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-text level="h2" type="danger">제목 텍스트</lh-text>
<lh-text ellipsis="{{true}}">한 줄 생략 텍스트……</lh-text>
<lh-text copyable copy-text="복사할 내용" onCopy="onCopy">복사 가능 텍스트</lh-text>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| level | 타이포그래피 급(h1~h6 / p / caption) | string | `p` |
| type | 시맨틱 색상(default / secondary / success / warning / danger) | string | `default` |
| strong | 굵게 | boolean | `false` |
| italic | 이탤릭 | boolean | `false` |
| underline | 밑줄 | boolean | `false` |
| mark | 강조 마크 | boolean | `false` |
| code | 코드 형태 | boolean | `false` |
| ellipsis | 생략: true는 한 줄, 수치는 여러 줄일 때 줄 수 | boolean / number | `false` |
| copyable | 복사 가능(copy-text가 내용 출처) | boolean | `false` |
| copy-label | 복사 버튼 문구 | string | `复制` |
| copy-text | 복사 내용(엔드 내 유일한 신뢰 출처) | string | `''` |
| disabled | 비활성화(복사 버튼 렌더링하지 않음) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onCopy | 복사 성공 | `{ text }` |
