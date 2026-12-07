# 20261130 - 구글 색인 누락 수정 및 pnpm audit 해소

## fix

### 구글 검색 색인 누락 (seo)

라이브 사이트 점검으로 찾은 원인 (Search Console 화면은 직접 확인하지 않음, 2026-11-30 기준):

- **sitemap URL 전부 301** — 2026-04-01 `trailingSlash: true` 활성화(`f79b2a0c2f`) 이후 사이트 정본 URL 은
  `/about/` 인데 sitemap 은 `/about` 그대로였다. 홈을 뺀 모든 URL 이 리다이렉트 → 「리다이렉트가 있는 페이지」로 색인 제외
- **canonical 부재 + og:url 홈 상속** — 하위 정적 페이지가 루트 레이아웃의 `og:url`(홈)을 물려받았다
- **목록 페이지 title 중복** — about/skills/education/contact/posts/projects 가 홈과 같은 title

수정:

- `app/sitemap.ts`: 모든 URL 에 trailing slash
- `app/layout.tsx`: `alternates.canonical` / `openGraph.url` 을 `"./"` 로 — Next 가 페이지 경로 + trailingSlash 로 해석
- 목록 페이지 6개에 `metadata` (title·description)
- `app/not-found.tsx`: `noindex` + canonical 제거 (전에는 `index, follow` 와 `/_not-found/` canonical 이 붙었다)

배포 후 할 일: Search Console 에서 sitemap 재제출, 「수정 결과 확인」, 주요 URL 색인 요청.

## chore

### pnpm audit 91건 → 0건 (deps)

- 1단계 `pnpm update` (semver 범위 내, 메이저 제외): 91건(critical 6 / high 26) → 2건
  - `next` 16.3.0 → 16.4.6, `shadcn` 4.2.0 → 4.23.1, `mermaid` 11.15.0 → 11.17.2, `react` 19.3.1, `tailwindcss` 4.3.5 등
- 2단계 남은 트랜지티브 2건을 경로별 override 로 고정

| override                                          | 이유                                                                             |
| ------------------------------------------------- | -------------------------------------------------------------------------------- |
| `@tailwindcss/typography>postcss-selector-parser` | typography 0.5.20 이 `6.0.10` 을 정확히 고정 → `>=6.1.5 <7`                      |
| `mermaid>katex`                                   | mermaid@11 은 `^0.16`, 패치는 0.18.2+ → `>=0.18.2 <0.19` (mermaid@12 는 `^0.18`) |

- katex 는 mermaid 선언 범위 밖이지만 mermaid 는 `$$` 수식일 때만 `katex.renderToString` 을 부른다. 0.18.10 으로 직접 호출 확인
- 3단계 기존 override 21개 제거 — lockfile 없이 새로 해석해도 취약점 2건뿐이어서 상위 패키지가 스스로 패치한 것으로 판단
- 확인 명령: `pnpm audit`, `pnpm ls --depth Infinity katex postcss-selector-parser` (2026-11-30: katex 0.18.10, postcss-selector-parser 6.1.6)
- `next dev` 16.4 가 만드는 `AGENTS.md` 와 `CLAUDE.md` 의 nextjs-agent-rules 블록 커밋 (지워도 dev 실행 시 재생성)

보류: eslint 10, mermaid 12, TypeScript 7, motion 14 메이저 업그레이드 (audit 대상 아님).

## docs

- `CLAUDE.md` 기술 스택 버전 갱신 (Next 16.4.6, React 19.3.1, Tailwind 4.3.5, Motion 12.43.0)

## feat (2026-12-07 추가)

- 블루스톤커넥트 이직 경력 반영 — about 경력 섹션, `lib/timeline-data.ts`(홈·education 공유), 홈 소개·사이트 description 직함(`Dev Team Lead`)
- 홈 프로젝트 그룹 라벨 `TILS AI` 는 틸스 시절 프로젝트 묶음이라 유지
