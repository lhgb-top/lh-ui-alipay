# 설치

## 사전 조건

- Alipay 개발자 도구(Stable 권장)
- 미니프로그램 Base Library ≥ 3.5.0

## npm 설치

미니프로그램 프로젝트 루트(`project.config.json`이 있는 디렉터리)에 설치합니다:

```bash
npm i @lh-ui/alipay @lh-ui/share
```

그 다음 Alipay 개발자 도구 메뉴: **도구 → npm 빌드** 로 `mini_npm/`을 생성합니다.

## 테마와 아이콘 불러오기

`app.acss`에서 토큰과 iconfont를 불러옵니다. **플랫폼 동작에 주의**: ACSS `@import`는 npm 패키지명을 해석하지 않습니다(패키지명 → `mini_npm` 매핑은 `usingComponents`의 js/json에만 적용). acss는 반드시 상대 경로를 사용해야 하며, `app.acss`와 `mini_npm`이 모두 miniappRoot에 있으므로 `./mini_npm/...`로 통일하여 작성합니다:

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> 컴포넌트가 의존하는 `@lh-ui/share` 런타임은 동일한 npm 빌드 과정에서 cjs 형태로 해석되므로 수동으로 불러올 필요가 없습니다.

## 컴포넌트 온디맨드 불러오기

페이지 또는 컴포넌트의 `.json`에 `usingComponents`를 선언합니다(본래 온디맨드 방식이며, 미사용 페이지의 번들 크기는 증가하지 않습니다):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## 전역 설정(선택)

`app.ts`에서 전역 크기 / 테마 / 언어를 설정합니다(각 플랫폼의 ConfigProvider와 일치):

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
