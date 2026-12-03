# ColorPicker 색상 선택기

트리거 + 패널(채도 판 / 색상 / 투명도 슬라이더 / 프리셋 색 / hex-rgb 입력)의
색상 선택기(Ant Design Mini / TDesign 모두 제공).

> 플랫폼 적응: 패널은 컴포넌트 트리 내 인라인 fixed style로 배치합니다
> (root-portal 없음) + SelectorQuery 측정 + share popper 순수 수학(AGENTS
> 五.8 부유 레이어 방침), 측정 실패 시 패널을 닫습니다; 드래그는 touch 3종
> 이벤트 + 측정 캐시 환산(wxapp / uniapp MP 분기와 동일 구조); 채도 판 배경은
> 현재 색상의 hsl 단색입니다(이중 레이어 그래디언트에 해당하는 share styles
> 규칙이 없어 이 플랫폼에서 임의로 시각을 보충하지 않고 share 측에서 통합
> 보충 예정); 키보드 미세 조정은 연결하지 않습니다(MP에 키보드 이벤트 없음).
> wxapp의 update:model-value 이벤트는 이 플랫폼에서 change로 전달합니다
> (하이픈 + 콜론은 AXML 바인딩에 사용할 수 없음).

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 색상(hex / rgb 문자열, 빈 문자열은 미선택) | string | `''` |
| format | 출력 형식(hex / rgb) | string | `hex` |
| show-alpha | 투명도 슬라이더 | boolean | `false` |
| predefine | 프리셋 색 팔레트(hex / rgb 문자열 배열) | array | `[]` |
| size | 크기 | string | `medium` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 비우기 가능 | boolean | `false` |
| placeholder | 플레이스홀더 | string | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 색상 변화(드래그 실시간 / 입력 2단계 / 색상 칩 직접 선택) | `{ value }` |
| onClear | 비우기 | `{}` |
| onVisibleChange | 패널 표시/숨김 | `{ visible }` |
