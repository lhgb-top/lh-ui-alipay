# Mentions 멘션

@ 멘션 입력 상자: 입력 끝의 @로 후보 패널을 트리거, 선택 시
`prefix + label + 공백`을 되돌려 씁니다(TDesign / Ant Design Mini 모두
제공).

> 단말 적응: 커서 위치를 읽을 수 없어(MP input의 onInput이 커서를
> 전달하지 않음) 항상 텍스트 끝을 커서로 간주합니다('텍스트 끝에서 @
> 트리거'만 지원, uniapp MP 분기와 동일한 방침); 패널은 컴포넌트
> 트리 내에서 인라인 fixed style 배치 + SelectorQuery 측정 + share
> popper 순수 수학을 권장; 키보드 내비게이션은 지원하지 않습니다(MP에
> 키보드 이벤트 없음). wxapp의 update:model-value 이벤트는 이
> 단말에서 change로 전달됩니다(하이픈 + 콜론은 AXML 바인딩에 사용할
> 수 없음).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="안녕 @장삼 " readonly />
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="@ 입력으로 멘션 시작"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 텍스트(@ 세그먼트 포함) | string | `''` |
| options | 후보 멤버(label은 텍스트에 되돌려 쓰고 value는 기계 식별자; disabled 가능) | array | `[]` |
| prefix | 트리거 문자 | string | `@` |
| placeholder | 플레이스홀더 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| multiline | 여러 줄(textarea 형태) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 텍스트 변화 | `{ value }` |
| onSelect | 후보 선택 | `{ option }` |
| onVisibleChange | 패널 표시 / 숨김 | `{ visible }` |
