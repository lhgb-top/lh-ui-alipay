# TabPane 탭 창

상시 렌더링되는 탭 패널(hidden으로 표시/숨김, 내부 상태 보존)로, lh-tabs
데이터 구동 컨테이너와 함께 사용하거나 독립적으로 사용할 수 있습니다.

> 디바이스 측 적응: wxapp의 name / label / disabled는 parent relations를 통해
> 컨테이너에 등록되고, 활성 상태는 컨테이너가 내려 보냅니다. Alipay 단말의
> 컨테이너는 items 데이터 구동 단일 컴포넌트이므로(relations 등록면 없음),
> 이 컴포넌트는 **독립적인 선언형 컴포넌트**를 대신 사용합니다. active는
> 사용자가 직접 내려 보냅니다(컨테이너의 activeName으로 판단).

<div class="sim-frame">
  <div class="lh-tab-pane">「패널 A」의 콘텐츠(active일 때 표시)</div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tab-pane name="a" label="패널 A" active="{{activeName === 'a'}}">패널 A 콘텐츠</lh-tab-pane>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| name | 탭 이름(고유 식별자, 컨테이너의 modelValue와 일치) | string | `''` |
| label | 탭 머리글 문구 | string | `''` |
| disabled | 비활성화(머리글 항목은 탭할 수 없으며, 컨테이너가 담당) | boolean | `false` |
| active | 활성 상태(패널 표시 여부) | boolean | `false` |
