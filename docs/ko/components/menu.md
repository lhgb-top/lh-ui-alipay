# Menu 내비게이션 메뉴

수직 / 수평 내비게이션 메뉴(TDesign Menu 동일류).

> 단말 적응(헤더 주석에 등록됨): 데이터 기반 `items`(label / key /
> disabled / children, 슬롯 자식 컴포넌트를 대체); hover 없음 — 수직
> 인라인 모드는 **아코디언 펼침**(share `toggleMenuOpen` 진원이
> 구동, unique-opened 단일 펼침), 수평 / 접기 모드는 오버레이를
> 재사용(`.lh-sub-menu__popper` + 인라인 fixed 층 외부 차단 층, 방향은
> CSS 사전 설정의 근사 배치); 트리 전체를 행 뷰로 평탄화(AXML에는
> 재귀 템플릿 없음), 들여쓰기는 행 단위 인라인 `padding-left`로
> 보상; 키보드 내비게이션은 미구현(미니프로그램에 키보드 이벤트
> 없음). share의 `moveMenuFocus`(DOM tabIndex 래퍼, @deprecated)는
> 폐기하고 도입하지 않습니다.

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">작업 공간 ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">개요</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">분석</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">시스템 설정</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">로그아웃</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: '작업 공간', children: [{ key: '1-1', label: '개요' }] },
      { key: '2', label: '시스템 설정' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| items | 메뉴 항목(key / label / disabled / children) | array | `[]` |
| mode | 모드(vertical / horizontal) | string | `vertical` |
| collapse | 접기(vertical 전용, 좁은 막대 + 오버레이 서브메뉴) | boolean | `false` |
| active | 현재 활성 key(제어형) | string / number | — |
| open-keys | 펼친 서브메뉴 keys(제어형; 미전달 시 자체 관리) | array | — |
| unique-opened | 서브메뉴 상호 배타적 펼침 | boolean | `false` |
| z-index | 오버레이 층수(미설정 시 전역 설정 따름) | number | 전역 설정 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onSelect | 메뉴 항목 탭 | `{ key, item, path }` |
| onOpenChange | 서브메뉴 펼침 / 접기 | `{ openKeys, key, opened }` |
