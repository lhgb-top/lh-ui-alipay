# 런타임 디버그 체크리스트 (Alipay 개발자 도구)

이 문서는 lh-ui-alipay의 **실제 검증** 체크리스트입니다. 단위 테스트 / typecheck /
verify:acss 게이트 통과 ≠ 미니프로그램에서 사용 가능 —— 아래 항목은 Alipay 개발자
도구에서 페이지별로 실측하고 결론을 회填(기록)해야 합니다.

## 현재 규모

- 61 컴포넌트(초기 23 + 보충 38, share core 순수 함수를 직접 소비) + 2개 명령형 서비스
- demo 페이지 57개(홈에 모든 진입점 포함). docs 페이지 55개
- 게이트 상태(2026-11-06 이 세션에서 실행): `pnpm build` ✅ / `verify:acss`
  65개 산물 위반 없음 ✅ / `pnpm test` 625개 테스트 모두 통과 ✅ / `typecheck` ✅ /
  `lint` 깨끗함 ✅

## 준비

1. `pnpm build`(dist/components/, dist/theme/, dist/icon/ 생성)
2. Alipay 개발자 도구로 `miniapp/` 열기(appid는 `mini.project.json` 참조.
   mini_npm은 build 미러에 포함됨)
3. 홈에 57개 demo 진입점이 모두 나열되어야 함

## 리스크 등록 회填란

| ID | 리스크 | 실측 결론 |
| --- | --- | --- |
| R1 | npm 빌드 체인(mini.project.json 형태, dist가 mini_npm을 미러링) | 회填 대기 |
| R3 | ACSS 화이트리스트와 WXSS 지원 면의 차이 | 회填 대기 |
| R4 | 이벤트 detail 필드 형태 차이 | 회填 대기 |

## 기초와 레이아웃 (기존 23개 컴포넌트 회귀)

- [ ] button: type/size/plain/round/circle/loading/disabled 전 형태 렌더링
- [ ] icon: iconfont 글리프 정상(app.acss가 dist/icon/iconfont.acss를 이미 불러옴)
- [ ] input: float label 떠오름, 글자 수 세기 `3/20`, clear 버튼
- [ ] tag / checkbox / radio / switch: 수식 클래스와 체크 상태(체크 표시는
      `::after` 의사 요소로 그려지므로 중점 확인)
- [ ] dialog: 마스크 표시, catchtouchmove 스크롤 관통 차단, z-index는 전역 설정 경유
- [ ] divider / space / row+col 그리드(Grid 배치는 호스트 노드를 자식 항목으로
      삼으므로 중점 확인)
- [ ] layout / header / aside / main / footer: flex 레이아웃
- [ ] avatar / badge / card / empty / image(`my.previewImage` 인덱스 변환)
- [ ] message / loading 서비스: 마운트 포인트 컴포넌트 구독, 큐 다듬기,
      duration 의미론

## 피드백과 레이어 (B1)

- [ ] alert: 네 가지 의미 색상, 아이콘, closable, plain
- [ ] drawer: 네 방향, mask-closable, 크기
- [ ] dropdown: items 렌더링, command 이벤트 콜백 매개변수, 영역 외 탭으로 닫기
- [ ] popover: placement 사전 설정 배치(순수 CSS), 화살표, 슬롯 내용
- [ ] tooltip: dark/light, placement
- [ ] popconfirm: confirm/cancel 이벤트, 버튼은 lh-button 재사용
      (복합 usingComponents 해석)

## 내비게이션과 단계 (B2)

- [ ] tabs: 탭 전환, 스크롤
- [ ] steps: 단계 연결선(offsetTops 등고 추정, 중점 확인)
- [ ] pagination: 페이지 범위와 생략 부호, 페이지 넘기기
- [ ] breadcrumb: 숨겨진 항목
- [ ] timeline: 타임라인 노드
- [ ] segmented: 세그먼트 선택기

## 폼 강화 (B3)

- [ ] input-number: 가감, 스텝, 비활성화
- [ ] select: 드롭다운 패널, 선택 회입(되돌려 쓰기)
- [ ] slider: touch 드래그로 값 가져오기
- [ ] rate: 별 선택
- [ ] form / form-item: 검증과 오류 문구

## 데이터 표시 (B4)

- [ ] progress: 선형/원형 진행
- [ ] skeleton: 스켈레톤 행 너비 순서
- [ ] statistic: 포맷된 수치
- [ ] transfer: 셔틀박스 선택 및 이동
- [ ] tree: 평면 목록 렌더링, 펼치기/접기
- [ ] table: 헤더/행 렌더링, scroll-view 스크롤
- [ ] cascader: 연쇄 패널 열

## 날짜와 고급 (B5)

- [ ] date-picker: 캘린더 그리드(Date는 plain화됨, 선택 상태 중점 확인)
- [ ] time-picker: 시간 열
- [ ] calendar: 월력
- [ ] virtual-list: scroll-view 스크롤 렌더링 창. `estimated-item-height` 동적 높이
      모드(측정 패치 후 창과 totalHeight가 부드럽게 수렴)
- [ ] notification: visible 구동, duration 자동 닫기. `stack` 누적 큐 모드
      (여러 카드의 translateY 오프셋, 측정 보정 타이밍은 R3 참조)

## 중점 실측 항목 (빌드 파이프라인을 방금 수정했으므로 우선 확인)

- [ ] pagination **활성 페이지 배경색**: share의 `.lh-pagination__page--active`와
      `:hover` 변형이 쉼표로 연결된 규칙. 정화 파이프라인은 조각별 필터링으로 변경됨
      (이전에는 기본 스타일이 연좌로 삭제됨) —— pagination demo를 열고 현재 페이지
      하이라이트가 렌더링되는지 직접 확인
- [ ] table **얼룩무늬**: share의 `:nth-child(even)`는 정화 시 `--even` 수식 클래스로
      재작성되고, 행 얼룩은 플랫폼 측 사전 계산 클래스가 담당 —— table에 `stripe`
      속성을 전달해 행별 배경 확인
- [ ] calendar / date-picker **캘린더 그리드 렌더링**: logic 계층이 Date 객체를
      plain화함(year/month/day/상태 필드). 선택 상태와 비활성 상태 중점 확인
- [ ] progress의 `type="circle"`: canvas 2d 실제 그리기(호 색상은 CSS 변수를
      해석하지 않음 —— 다크 모드에서는 명시적으로 color를 전달해야 함.
      구형 Base Library에 canvas node가 없으면 조용히 건너뜀)
- [ ] 폼 aria: checkbox/radio/switch/slider/rate 루트 노드의 aria 속성
      (실기기에서 스크린 리더 동작 실측). 빈 label이 빈 aria-label로 떨어질 때의
      스크린 리더 폴백
- [ ] config-provider demo의 다크 모드 런타임 전환(`.dark` 분기 + ACSS에서
      `page.dark` 복합 선택자의 파싱 지원도, R3)
- [ ] checkbox / radio / switch / dialog: 체크 표시와 슬라이더는 share styles의
      `::after` 의사 요소로 그려짐 —— 네 가지 형태(기본/선택/비활성/반선택)를
      순서대로 렌더링하며 의사 요소가 적용되는지 확인

## 시장 조사 보충 (M-a5의 8개 컴포넌트, 새로운 실측 면)

- [ ] collapse: 아코디언/다중 펼치기, 제어되는 onChange 회입, 펼치기 애니메이션
      (grid-template-rows 0fr/1fr)
- [ ] descriptions: border 모드, span 열 걸치기, column 고정값 레이아웃
- [ ] spinner: 세 가지 크기, 사용자 정의 색상(border 링의 열화된 시각 ——
      플랫폼에서의 인상을 판단)
- [ ] affix: **CSS sticky의 페이지 수준과 scroll-view 내부에서의 동작**(R3 회填 대기).
      offset-bottom 정밀 모드와 scroll-top 회입
- [ ] backtop: 페이지 수준 my.pageScrollTo로 맨 위로. visibility-height 임계값
      표시/숨김
- [ ] anchor: `my.createSelectorQuery()` 페이지 스코프 일괄 측정(R3 회填 대기).
      my.pageScrollTo selector 점프. 하이라이트 연동
- [ ] menu: 세로 아코디언 펼치기, 가로/접힘 플로팅 서브메뉴(CSS 사전 설정 위치의
      근사 배치)
- [ ] upload: my.chooseImage로 목록에 추가, max-count 초과 exceed, accept/크기
      거부 reject, my.previewImage 미리보기, 삭제 회입

## 회填 규약

- 각 항목은 「✅ 통과 / ⚠️ 이상(스크린샷+콘솔 로그)」로 기록
- 이상 항목은 `docs/alipay/alipay组件库计划.md`의 R1–R4 리스크 표에 등록하고
  AGENTS.md §5에 동기화
- 플랫폼 차이를 확인한 후, 해당 헤더 주석의 「IDE 실측 대기」 표시를 실측 결론과
  날짜로 변경
