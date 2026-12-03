# Link 링크

의미 색상 + 밑줄 형태의 텍스트 링크(Ant Design Mini / TDesign 모두
제공).

> 단말 적응: a 태그 내비게이션 의미가 없어 탭은 click 이벤트로
> 비즈니스 레이어에 전달; hover 밑줄 형태는 단말에서 적용되지
> 않습니다(호버 의미 없음), always / none 형태는 logic 층의 인라인
> style이 text 노드에 적용됩니다.

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">기본 링크</div>
    <div class="lh-link lh-link--primary">주요 링크</div>
    <div class="lh-link lh-link--success">성공 링크</div>
    <div class="lh-link lh-link--warning">경고 링크</div>
    <div class="lh-link lh-link--danger">위험 링크</div>
    <div class="lh-link lh-link--info">정보 링크</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">상시 밑줄</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">밑줄 없음</div>
    <div class="lh-link lh-link--primary lh-link--disabled">비활성화 링크</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">상세 보기</lh-link>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 의미 유형(default / primary / success / warning / danger / info) | string | `default` |
| underline | 밑줄 형태(always / hover / none; hover는 단말에서 없음으로 렌더링) | string | `hover` |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 탭(비활성화 시 미발생) | `{}` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 링크 문구 |
| prefix / suffix | 앞뒤 아이콘 영역 |
