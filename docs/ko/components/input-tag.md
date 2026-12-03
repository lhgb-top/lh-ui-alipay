# InputTag 태그 입력

태그 행 + 인라인 입력 상자로 이루어진 태그 입력(TDesign / Vant 모두
제공).

> 단말 적응: enter는 소프트 키보드의 완료 키(onConfirm)로, comma /
> space는 입력값 끝문자 판정으로 처리(MP에는 키 이벤트가 없음);
> 키보드 내비게이션 / backspace 끝 태그 삭제는 지원하지 않습니다.
> wxapp의 update:model-value 이벤트는 이 단말에서 change로
> 전달됩니다(하이픈 + 콜론은 AXML 바인딩에 사용할 수 없음).

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">중국풍</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">水墨</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="입력 후 완료 키를 누르세요" readonly />
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="입력 후 완료 키를 누르세요"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 태그(제어형: 비어 있지 않을 때 동기화 미러링) | string[] | `[]` |
| trigger | 제출 트리거 키(enter / comma / space) | string | `enter` |
| placeholder | 플레이스홀더 | string | `''` |
| max | 태그 상한(0 이하면 제한 없음) | number | `0` |
| allow-duplicate | 중복 태그 허용 | boolean | `false` |
| readonly | 읽기 전용(입력 상자와 닫기 버튼 미렌더링) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 태그 변화 | `{ value }` |
| onAdd | 태그 추가 | `{ tag }` |
| onRemove | 태그 삭제 | `{ tag }` |
