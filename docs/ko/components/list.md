# List 리스트

하단 도달 자동 로드(페이지 매김 스트림): `scroll-view`가 담당(`scroll-y` +
`lower-threshold` + `onScrollToLower`), 상태 기계와 하단 도달 게이트는
`@lh-ui/share/lib/core/list/logic`를 소비; loading 표시는
`lh-spinner`를 내장, finished / error 문구는 share 언어 팩을
사용합니다.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">산수 첫 번째</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">화조 두 번째</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">인물 세 번째</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">더 이상 항목이 없습니다</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 Alipay 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: 스크롤 컨테이너는 컴포넌트가 직접 렌더링하는
> `scroll-view`(`height` prop으로 컨테이너 높이 지정); 페이지 단위
> 스크롤 시나리오는 사용자 페이지가 직접 구동합니다(컴포넌트는 제어형으로
> 동작). `empty-text` / empty 슬롯은 콘텐츠 개수를 알 수 없어(미니프로그램
> 런타임은 기본 슬롯의 자식 노드 목록을 가져올 수 없음) 이 단말에서
> 적용되지 않습니다, 빈 상태가 필요하면 `finished` + 직접 렌더링한
> `lh-empty`를 사용하세요.

## 기본 사용법

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['산수 첫 번째', '화조 두 번째'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // 데이터 수신: 항목을 추가하고 loading=false; 전부 가져오면 finished=true; 실패 시 error=true
      this.setData({ items: this.data.items.concat(['인물 세 번째']), loading: false })
    }, 800)
  },
})
```

## 실패 시 재시도

`error` 상태가 되면 하단에 '로드 실패, 탭하여 재시도'를 렌더링하고,
탭 시 컴포넌트가 `update:error`를 되돌려 쓰고 `load`를 재발생시킵니다
(사용자가 데이터를 가져옵니다).

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| loading | 로드 중(하단에 loading 슬롯 렌더링, 그동안 하단 도달 재발생 안 함) | `boolean` | `false` |
| finished | 전부 로드 완료(하단에 '더 이상 항목이 없습니다' 렌더링, 하단 도달 감시 중지) | `boolean` | `false` |
| error | 로드 실패(하단에 재시도 진입 렌더링, 탭 시 load 재발생) | `boolean` | `false` |
| offset | 하단 도달 사전 감지 px(scroll-view의 lower-threshold에 매핑) | `number` | `100` |
| immediate-check | 마운트 직후 한 번 확인(첫 화면이 하단 도달이면 load 바로 발생) | `boolean` | `true` |
| height | 스크롤 컨테이너 높이 px(0 = 미지정, 사용자 컨테이너가 제약) | `number` | `0` |
| empty-text | 빈 상태 문구(이 단말에서는 적용되지 않고 계약 자리만 보존) | `string` | — |
| aria-label | 접근성 이름 | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| load | 하단 도달(또는 마운트 즉시 확인 적중): 사용자가 데이터를 가져온 뒤 loading/finished/error 업데이트 | — |
| update:error | error 상태에서 재시도 탭 시 되돌려 씀(`{ value: false }`) | `{ value }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default(기본) | 목록 항목 콘텐츠 |
| loading | 로드 중 표시(기본 `lh-spinner`) |
| finished | 끝 도달 표시(기본 '더 이상 항목이 없습니다', 언어 팩 사용) |
| error | 실패 표시(기본 '로드 실패, 탭하여 재시도', 탭 시 load 재발생) |

## 접근성

루트 노드 `aria-role="feed"`, `aria-label` 미전달 시 share core의
`getListAria`가 상태별 기본 안내를 생성합니다(로드 중 / 끝 도달 /
실패 재시도).
