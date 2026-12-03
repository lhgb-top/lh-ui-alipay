# Grid 그리드

24열제 CSS Grid 그리지: `lh-row` 컨테이너 + `lh-col` 열.

> 플랫폼 내 차이: 반응형 중단점(xs~xl)은 개방하지 않습니다 — 미니프로그램에는
> matchMedia가 없고(uniapp도 MP는 고정 xs로 폴백), `gutter` 열 간격은
> 보류합니다(uniapp은 provide/inject로 전달하나 미니프로그램에는 해당 메커니즘이 없음).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## 분할 오프셋과 정렬

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| justify | 주축 정렬(start / center / end / space-between / space-around) | string | `start` |
| align | 교차축 정렬(top / middle / bottom; center는 middle의 호환 별칭) | string | `top` |
| wrap | 줄 바꿈 여부 | boolean | `true` |

## Row Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 그리드 열(lh-col) |

## Col Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| span | 차지하는 열 수(24 그리드제, 0 = 열을 차지하지 않고 위치만) | number | `24` |
| offset | 좌측 오프셋 열 수 | number | `0` |
| push | 우측 이동 열 수 | number | `0` |
| pull | 좌측 이동 열 수 | number | `0` |

## Col Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 열 내용 |
