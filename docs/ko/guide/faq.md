# 자주 묻는 질문

## 온디맨드로 불러오려면?

페이지 json의 `usingComponents` 명시적 선언이 곧 온디맨드입니다——선언하지 않은
컴포넌트는 번들에 들어가지 않습니다:

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## 스타일 재정의와 테마 커스터마이징

- 컴포넌트 json은 `addGlobalClass: true` + `styleIsolation: 'shared'`로 고정됩니다:
  페이지 acss에서 컴포넌트 내부 클래스명(`lh-button--primary` 등 BEM 클래스)을
  직접 덮어쓸 수 있습니다.
- 색상/반경/글자 크기는 모두 `var(--lh-*, fallback)` 토큰을 따릅니다: 토큰을 바꾸면
  스킨이 바뀝니다. 구체적인 속성을 덮어쓰지 마세요.
- 다크 모드: `page.dark`가 자동으로 적용됩니다. 국소 다크 모드는
  [ConfigProvider](/components/config-provider)의 `mode="dark"`로 감싸면 됩니다
  (`.dark` 클래스가 DOM을 따라 전파됩니다).

## px와 rpx

컴포넌트 라이브러리는 항상 px를 그대로 출력합니다(uniapp 버전과 동일한 정책).
화면에 맞춰 스케일링해야 할 때는 사용 측에서 직접 환산하거나, 페이지 루트 노드에
`transform: scale`을 적용하는 방식을 사용자 책임하에 선택하세요.

## setLhConfig 이후에 컴포넌트가 변하지 않나요?

전역 설정은 컴포넌트가 **class를 계산할 때**의 폴백 읽기이며, 이미 마운트된 인스턴스는
자동으로 다시 계산하지 않습니다. `app.ts` 시작 시 한 번 설정하는 것을 권장합니다;
런타임에 반드시 전환해야 한다면 컴포넌트 속성 업데이트를 한 번 트리거하세요
(또는 노드를 재구성하세요). 자세한 내용은 [플랫폼 차이 · 동작 차이점](/guide/differences)을
참조하세요.

## vendor/ 디렉터리는 무엇인가요?

`scripts/local-share-sync.mjs`가 패밀리 레이아웃이 아닌 경우(형제 디렉터리에
`../lh-ui/share`가 없는 경우) npm 패키지 `@lh-ui/share`의 산물을 gitignore된
`vendor/`로 동기화하여 빌드가 읽을 수 있게 합니다. `dist/`와 마찬가지로 로컬 산물이므로
커밋하지 말고 수동으로 편집하지 마세요.

## 빌드 산물을 수동으로 편집해도 되나요?

안 됩니다. `lh-<name>.acss`, `src/theme/index.acss`, `src/icon/icon-map.ts`,
`docs/.vitepress/theme/lh-styles.css`는 모두 스크립트가 생성합니다. share 리포지터리의
스타일 소스를 변경한 후 `pnpm build:styles`를 다시 실행하세요.
문서 사이트 시뮬레이터 스타일을 변경하려면 `pnpm build:docs-styles`를 다시 실행하세요.

## 플랫폼 간 선택은 어떻게?

크로스 플랫폼(H5 + 미니프로그램을 한 코드베이스로)은 uniapp 버전을 선택하세요.
순수 Alipay 미니프로그램 네이티브 프로젝트, 프레임워크 오버헤드 제로는 이 리포지터리를
선택하세요. 둘은 share 계약과 스타일 소스를 공유하고 API가 동일하며, 마이그레이션 비용은
런타임 경계에 있습니다([플랫폼 차이](/guide/differences) 참조).
