# Result 결과

상태 아이콘 + 제목 + 부제목 + 추가 작업 영역의 결과 페이지입니다
(Ant Design Mini / Vant / TDesign 모두 제공).

> 단말 적응: 결과 아이콘은 iconfont 글리프로 표현되며(MP 템플릿은 svg를
> 지원하지 않음), 상태 기본 아이콘은 share getResultIconName이 산출합니다;
> title / sub-title은 선언적 문구 props이며 기본 슬롯이 추가 작업 영역을
> 담당합니다.

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">작업 성공</div>
    <div class="lh-result__subtitle">임시 보관함에 저장되었습니다</div>
    <div class="lh-result__extra">추가 작업 영역</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">작업 실패</div>
    <div class="lh-result__subtitle">네트워크 오류, 잠시 후 다시 시도해 주세요</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-result status="success" title="작업 성공" sub-title="저장됨">
  <view>기본 슬롯이 추가 작업 영역을 담당합니다</view>
</lh-result>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| status | 결과 상태(info / success / warning / error) | string | `info` |
| icon | 커스텀 아이콘 이름(iconfont 글리프; 빈 문자열 = 상태 기본 아이콘) | string | — |
| icon-size | 아이콘 글자 크기(px) | number | `64` |
| title | 제목 | string | `''` |
| sub-title | 부제목 | string | `''` |
