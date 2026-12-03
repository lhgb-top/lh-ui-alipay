# Divider 구분선

콘텐츠를 구분하는 구분선으로, 가로 / 세로와 문구 포함 형태를 지원합니다.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">챕터 1</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">챕터 2</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## 문구 포함

> 플랫폼 내 차이: vue3 / uniapp에서는 기본 슬롯이 문구를 담당하지만, 미니프로그램에서는
> 슬롯 내용 유무를 감지할 수 없어 이 플랫폼의 동등 prop은 `text`이며, 슬롯 내용은
> 문구 뒤에 이어져 표시됩니다.

```xml
<lh-divider text="챕터 1"></lh-divider>
<lh-divider text="좌측" label-position="left"></lh-divider>
<lh-divider text="점선" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| direction | 방향(horizontal / vertical) | string | `horizontal` |
| dashed | 파선 | boolean | `false` |
| text | 문구(이 플랫폼의 동등 형태, 상단 차이 설명 참조) | string | — |
| label-position | 문구 정렬(left / center / right) | string | `center` |
| border-style | 테두리 스타일(dashed / dotted), dashed보다 우선 | string | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | text 문구 뒤에 추가되는 내용(상단 플랫폼 내 차이 설명 참조) |
