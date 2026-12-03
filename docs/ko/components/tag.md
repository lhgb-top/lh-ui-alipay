# Tag 태그

표시와 선택에 사용하는 태그입니다.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">태그</span>
    <span class="lh-tag lh-tag--success">성공</span>
    <span class="lh-tag lh-tag--warning">경고</span>
    <span class="lh-tag lh-tag--danger">위험</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">둥근 모서리</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">테두리</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tag type="primary">태그</lh-tag>
<lh-tag type="success">성공</lh-tag>
<lh-tag type="warning">경고</lh-tag>
<lh-tag type="danger">위험</lh-tag>
```

## 닫기 가능

```xml
<lh-tag closable type="primary" onClose="onClose">닫기 가능</lh-tag>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 유형(default / primary / success / warning / danger / info) | string | `default` |
| size | 크기 | string | 전역 설정 또는 `medium` |
| closable | 닫기 가능 | boolean | `false` |
| disabled | 비활성화(close 발생하지 않음) | boolean | `false` |
| round | 둥근 모서리 | boolean | `false` |
| hit | 테두리 형태 | boolean | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 태그 문구 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClose | 닫기 버튼 탭 | — |
