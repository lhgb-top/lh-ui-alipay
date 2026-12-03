# MenuItem 메뉴 항목

독립적인 내비게이션 메뉴 항목(active / disabled 수식), lh-menu 데이터
기반 컨테이너와 함께 사용하거나 자유롭게 조립합니다.

> 단말 적응: wxapp에서는 활성 상태를 컨테이너가 parent relations로
> 브로드캐스트, 탭은 relations를 통해 { index, indexPath }를
> 전달합니다; Alipay 단말의 컨테이너는 items 데이터 기반 단일
> 컴포넌트(relations 등록면 없음)이므로, 이 컴포넌트는 **독립 선언형
> 컴포넌트**로 구현합니다: active는 사용자가 직접 전달(index ===
> 컨테이너 active), 탭 시 곧바로 click { index }를 발생;
> indexPath 조상 체인은 단말에서 수집할 수 없어 제공하지 않습니다.

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">홈</div>
    <div class="lh-menu-item">주문</div>
    <div class="lh-menu-item lh-menu-item--disabled">사용자(비활성화)</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">홈</lh-menu-item>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index | 고유 식별자(click 반환값; 빈 문자열은 탭 불가) | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| active | 활성 상태(index === 컨테이너 active일 때 사용자가 전달) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 탭 | `{ index }` |
