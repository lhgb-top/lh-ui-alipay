# CollapseItem 접기 항목

독립적인 접기 패널 항목(머리 + 화살표 + 콘텐츠 영역), lh-collapse 데이터 구동
컨테이너와 함께 사용하거나 자유롭게 조립합니다.

> 플랫폼 적응: wxapp의 펼침 상태는 컨테이너가 relations로 전달하고
> (applyCollapseContext), 탭 시 relations를 따라 key를 올려 컨테이너가 통합
> 전환합니다; Alipay 플랫폼의 컨테이너는 items 데이터 구동 단일 컴포넌트(relations
> 등록면 없음)라, 이 컴포넌트는 **독립 선언형 컴포넌트**로 변경합니다: expanded는
> 사용자가 직접 전달하고, 머리 탭 시 toggle { key }를 발생시켜 사용자가 회신하게
> 합니다. 높이 전환은 연결하지 않습니다(a:if로 바로 열고 닫음).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">첫 항목 <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">이것은 첫 항목의 접기 콘텐츠입니다.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">둘째 항목(접힌 상태) <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-collapse-item title="첫 항목" name="1" expanded="{{expanded}}" onToggle="onToggle">
  접기 콘텐츠
</lh-collapse-item>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목(title 슬롯의 폴백 문구) | string | `''` |
| disabled | 비활성화(전환 불가) | boolean | `false` |
| name | 고유 키(미전달 시 index 순번으로 폴백) | string / number | — |
| expanded | 펼침 상태(제어, 머리 탭 시 toggle를 발생시켜 사용자가 회신) | boolean | `false` |
| index | 순번(name 미전달 시 키로 폴백) | number | `-1` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onToggle | 머리 탭 | `{ key }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 패널 콘텐츠 |
| title | 머리 제목(title prop으로 폴백) |
