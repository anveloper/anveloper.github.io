# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **채용 담당자·협업 제안자**: 이력서나 링크로 들어와 몇 분 안에 "누구이고, 무엇을 만들었고, 어떤 기술을 쓰는가"를 판단하고 연락처를 찾는다.
- **글 읽는 개발자**: 검색으로 특정 블로그 글(멀티테넌트, Next.js·Prisma 업그레이드, AI 에이전트 워크플로 등)에 바로 착지해 끝까지 읽고 다음 글을 찾는다.
- 두 집단의 비중은 같다 (2026-12-15 사용자 확인).

## Product Purpose

웹 개발자 안성진(anveloper)의 포트폴리오이자 기술 블로그. 성공은 채용 담당자가 프로젝트와 경력을 빠르게 파악해 연락하고, 개발자 독자가 글을 편하게 읽고 다른 글로 이어 가는 것.

## Positioning

판매사·공급사·어드민 다중 플랫폼, 멀티테넌트 SaaS, 레거시 마이그레이션, AI 에이전트 워크플로를 실제로 설계·운영한 현업 개발팀장의 작업물과 기록. 프로젝트마다 실제 결과물(스크린샷, 문서, 회고)이 있다.

## Operating Context

- 정적 빌드(Next.js App Router, `output: export`)로 GitHub Pages에 배포. 서버 런타임 없음.
- 글·프로젝트는 `_posts/`, `_projects/`의 MDX + frontmatter. 콘텐츠 구조는 유지한다.
- 댓글은 giscus, 분석은 GA4.

## Capabilities and Constraints

- 페이지: 홈, 글 목록(페이지네이션)·상세(TOC, Mermaid, 코드 하이라이트), 프로젝트 목록·상세, About, Skills, Education, Contact, 404.
- 새 디자인이 기본 스킨이 되고, 현재 레이아웃과 4개 테마(light/dark/korean/terminal)는 "클래식" 스킨으로 전환해 볼 수 있게 보존한다 (2026-12-15 결정).
- 기본 스킨의 홈은 스크롤에 따라 가로선 그림이 바뀌고 프로젝트가 한 화면에 카드 하나씩 맞춰 멈추는 구성이다. 작업 타일 홈을 대신한다 (2026-12-24 결정). 원고지 스킨(2026-12-15)은 인상이 약하고 읽기 불편해 없앴다 (2026-12-22 결정).
- 큰 글자로 인상을 내지 않는다. 가독성이 먼저다. 글 읽기 페이지는 조용하게 둔다 (2026-12-22 결정).
- 프로젝트는 계속 늘어난다. MDX 추가만으로 홈·목록·상세가 갱신되어야 한다 (2026-12-22 결정).
- 기존 로고 텍스트 애니메이션, 타이핑 문장 등 개별 요소는 유지 의무가 없다 (2026-12-15 결정).
- JS 없이도 콘텐츠가 보여야 하고(SSR 정적 HTML), 키보드·터치·reduced motion을 지원해야 한다.

## Brand Commitments

- 이름: 안성진 / anveloper / anveloper.dev.
- 문구: "언어로 세상을 표현하는 개발자", "오늘의 쓸모를 다하는 사람". 사실 문구(경력, 자격증, 프로젝트 설명)는 바꾸지 않는다.
- 한국어 콘텐츠가 중심. Pretendard(본문), D2Coding(코드) 서브셋 폰트 보유.

## Evidence on Hand

- 프로젝트 14개 (`_projects/*.mdx`, 이미지 `public/images/projects/`).
- 블로그 글 20개 (`_posts/*.mdx`).
- 프로필 사진 `public/profile.webp`, OG 이미지 `public/og.png`.
- 경력·자격증·학력은 `app/about`, `app/education`, `lib/` 데이터. 추천사·수치 성과는 없다 — 만들어 넣지 않는다.

## Product Principles

1. 작업물이 먼저 보인다. 설명보다 실제 결과물.
2. 글은 읽기가 우선이다. 연출은 읽기를 방해하지 않는다.
3. 사실만 쓴다. 성과·수치를 꾸며 넣지 않는다.
4. 정적 사이트의 단순함을 지킨다.

## Accessibility & Inclusion

키보드 탐색, 보이는 포커스, 44px 안팎 터치 영역, `prefers-reduced-motion` 존중, 한국어 어절 단위 줄바꿈.
