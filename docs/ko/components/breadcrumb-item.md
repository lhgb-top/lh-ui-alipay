# BreadcrumbItem 이동 경로 항목

독립적인 빵조각 내비게이션 항목(링크 / 텍스트 + 구분 기호 + 접힌 말줄임표)으로,
lh-breadcrumb 데이터 구동 컨테이너와 조합하거나 단독으로 조립할 수 있습니다.

> 단말 내 적응: wxapp의 위치 매개변수(index / isLast / isHidden / ellipsisBefore /
> separator)는 컨테이너가 parent relations를 통해 전달합니다; Alipay 플랫폼의
> 컨테이너는 items 데이터 구동 단일 컴포넌트이므로(relations 등록면 없음),
> 이 컴포넌트는 **독립적인 선언형 props**로 변경합니다. 링크 이동은 click
> 이벤트를 사용자에게 넘기고, to가 비어 있지 않을 때 컴포넌트 내부에서
> my.navigateTo를 보충 발생시킵니다; 말줄임표 탭은 expand 이벤트를 발생시켜
> 사용자가 컨테이너의 펼침 상태를 되돌려 씁니다.

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">홈</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">주문 센터</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">배송 상세</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-breadcrumb-item label="주문 센터" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="현재 페이지" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| label | 항목 문구(기본 슬롯의 폴백 문구) | string | `''` |
| to | 이동 주소(마지막 항목이 아니고 비어 있지 않을 때 링크로 렌더링) | string | `''` |
| separator | 구분 기호 | string | `/` |
| index | 항목 순서(click 반환 매개변수용) | number | `-1` |
| is-last | 마지막 항목(현재 페이지, 텍스트로 렌더링) | boolean | `true` |
| is-hidden | 접힘 시 숨김(a:if가 렌더링을 건너뜀) | boolean | `false` |
| ellipsis-before | 접힌 말줄임표가 이 항목 앞에 렌더링됨 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 링크 탭 | `{ to, index }` |
| onExpand | 말줄임표 버튼 탭 | `{}` |
