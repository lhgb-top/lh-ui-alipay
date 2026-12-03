# SubMenu 하위 메뉴

내비게이션 하위 메뉴(제목 + 화살표 + 세로 인라인 패널)로, lh-menu 데이터 구동
컨테이너와 함께 사용하거나 자유롭게 조립할 수 있습니다.

> 디바이스 측 적응: wxapp의 컨텍스트(mode / collapse / openeds)는 컨테이너가
> relations를 통해 브로드캐스트하며, 세로 인라인 / 가로 접기 플라이아웃
> (root-portal + popper) 두 가지 형태가 있습니다. Alipay 단말의 컨테이너는
> items 데이터 구동 단일 컴포넌트이므로(relations 등록면 없음), 이 컴포넌트는
> **세로 인라인 형태만 전달**합니다(expanded / active 선언형 props, 제목을
> 탭하면 toggle을 발생시켜 사용자가 다시 씁니다). 가로 / 접힘 상태의
> 플라이아웃 패널은 컨테이너 lh-menu의 데이터 구동 popper 패널이 담당합니다.
> 중첩 sub-menu는 지원하지 않습니다(wxapp과 마찬가지로 보류).

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">상품 관리 <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">상품 목록</div>
          <div class="lh-menu-item">상품 추가</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">주문 관리(비활성화) <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-sub-menu index="goods" title="상품 관리" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">상품 목록</lh-menu-item>
</lh-sub-menu>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index | 고유 식별자(toggle 콜백 매개변수) | string | `''` |
| title | 제목 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| active | 활성 상태(하위 item이 활성화될 때 사용자가 내려 보냄) | boolean | `false` |
| expanded | 펼침 상태(제어 방식, 제목을 탭하면 toggle을 발생시켜 사용자가 다시 씀) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onToggle | 제목 탭 | `{ index, opened }` |
