# 2026-12-12 디자인·반응형 전면 정리

Impeccable(`audit`·`polish`·`adapt`)과 frontend-design 스킬로 기존 정체성(4개 테마, 색 토큰, 문구)을
유지한 채 다듬었다. 확인은 `impeccable shot`(1440·768·390·360px)과 `impeccable detect`(빌드된 `out/*.html`),
라이트·묵향·터미널 테마 브라우저 확인으로 했다.

## fix

- **헤더가 서버 HTML 에 없던 문제** — `NavBar` 가 `useMounted` 로 마운트 전 `null` 을 반환해 정적 HTML 에
  네비게이션이 없었고 로드 시 레이아웃이 밀렸다. 하이드레이션 게이트를 테마 아이콘(`ThemeSelector`)으로만 좁혔다.
- **로고 하이드레이션 불일치** — `text.split("")` 이 이모지 서로게이트 쌍을 반으로 잘라 서버·클라이언트 텍스트가
  달랐다(게이트에 가려져 있던 기존 버그). `Array.from(text)` 로 코드 포인트 단위 분할.
- 모바일 아이콘 링크에 접근 가능한 이름이 없던 문제 — `aria-label`·`aria-current` 추가.

## feat / style

- 모바일 헤더를 두 줄 → 한 줄(로고 + 페이지 아이콘 + 테마)로. 소셜 링크는 모바일에서 푸터로 넘김. 터치 영역 40px.
- 홈: 타이핑 자기소개를 히어로의 큰 문장으로(유일한 강조점), 대문자·자간 eyebrow 라벨을 문장형 제목으로,
  hover 에만 보이던 섹션 링크를 「전체 보기」로 항상 노출, 10~11px 글자를 12px 이상으로.
- 섹션마다 스크롤 등장하던 Motion 애니메이션 제거 → 히어로 1곳만 CSS(`tw-animate-css`) 등장.
  JS 없이도 콘텐츠가 보이고, 홈이 클라이언트 컴포넌트에서 서버 컴포넌트가 됐다. `motion` 의존성 삭제.
- 한국어 줄바꿈 `word-break: keep-all` (「인\n스턴스」 방지), 제목 `text-wrap: balance`, 본문 `pretty`,
  `time` 고정폭 숫자. MDX 표 헤더 줄바꿈 금지로 모바일에서 가로 스크롤.
- 푸터 내용 폭을 본문 폭과 맞춤(데스크톱에서 64px 안쪽으로 들어가 있었음).
- 내부 페이지 제목 크기 상향(`text-2xl md:text-3xl`), About 을 라벨 열 + 본문 열 레이아웃으로,
  Contact 를 구분선 목록 + 큰 링크 영역으로, 프로젝트 필터 버튼 40px·AI 배지 12px.

## 남긴 것

- 터미널 테마의 초록 글로우·스캔라인은 detector 가 `dark-glow` 로 잡지만 테마 정체성이라 유지.
- `app/layout.tsx` 의 테마 초기화 인라인 `<script>` 는 개발 모드에서 React 경고가 뜬다. `next/script`
  `beforeInteractive` 로 옮기면 실행이 늦어져 테마 깜빡임이 생길 수 있어 그대로 둠(운영 동작 정상).
