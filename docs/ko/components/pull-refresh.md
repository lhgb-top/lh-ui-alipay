# PullRefresh 당겨서 새로고침

당겨서 새로고침: 제스처 상태 머신 pulling → loosing → loading → success이며,
상태 머신과 문구 파생은 모두 `@lh-ui/share/lib/core/pull-refresh/logic` 순수
로직을 소비합니다.

> **플랫폼 차이(등록)**: 이 단말의 scroll-view에는 **refresher 기능이 없어**,
> 컴포넌트가 "제어형 새로고침 컨테이너"로 강등됩니다——사용 측은 페이지 수준
> `onPullDownRefresh`에서 `model-value=true`를 설정하고, 컴포넌트는 loading
> 헤더 뷰를 렌더링합니다; 데이터를 당겨오면 `false`를 설정하고 success 짧은
> 알림(500ms) 후 복귀합니다. uniapp/wxapp은 scroll-view refresher 이벤트
> 매핑을 사용합니다(각 단말 문서 참조); web 3단말은 touch 제스처입니다.

## 기본 사용법(페이지 수준 구동)

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">항목 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** 페이지 수준 당겨서 새로고침: 트리거 후 refreshing=true 설정 */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // 데이터 수신 후 false로 설정, 성공 알림 후 자동 복귀
      })
    }, 800)
  },
})
```

페이지는 `miniapp/mini.project.json` 또는 페이지 `style`에서 당겨서 새로고침을
켜야 합니다(Alipay 개발자 도구 "당겨서 새로고침" 미리보기). 페이지
`onPullDownRefresh`는 이 단말의 유일한 실제 트리거 원본입니다(페이지 수준
사용법 등록).

## 커스텀 헤더

`head` 네임드 슬롯이 기본 문구 알림을 대체합니다:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>로딩 중…</text></view>
  <view>내용</view>
</lh-pull-refresh>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 새로고침 중(제어: 페이지 onPullDownRefresh / 비즈니스 측에서 true 설정) | `boolean` | `false` |
| head-height | 헤더 높이 / 스냅 높이 px | `number` | `50` |
| pulling-text | 당기기 알림(미전달 시 언어 팩 pullRefresh.pulling 사용) | `string` | `''` |
| loosing-text | 놓기 알림(미전달 시 언어 팩 pullRefresh.loosing 사용; 이 단말은 정적 렌더링만) | `string` | `''` |
| loading-text | 새로고침 중 알림(미전달 시 언어 팩 pullRefresh.loading 사용) | `string` | `''` |
| success-text | 성공 알림(미전달 시 언어 팩 pullRefresh.success 사용) | `string` | `''` |
| disabled | 비활성화(헤더 렌더링 안 함) | `boolean` | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 페이지 콘텐츠 |
| head | 커스텀 헤더(loading / success 상태 렌더링) |

## 접근성

루트 노드의 `aria-busy`가 새로고침 중임을 나타냅니다.
