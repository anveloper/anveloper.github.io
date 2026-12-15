---
name: anveloper.dev
description: 웹 개발자 안성진의 포트폴리오·기술 블로그 — 원고지 스킨
colors:
  paper: "#f7f8f4"
  rule: "#6fa287"
  rule-soft: "#c4dacb"
  ink: "#16202e"
  pencil: "#5f6663"
  proof: "#d7262b"
  link-green: "#2f6b4a"
  sheet-white: "#ffffff"
  wash: "#ecf1ea"
typography:
  cell-name:
    fontFamily: "MaruBuri Sheet, MaruBuri, serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
  cell-line:
    fontFamily: "MaruBuri Sheet, MaruBuri, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "MaruBuri Sheet, MaruBuri, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Pretendard Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Pretendard Variable, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  code:
    fontFamily: "D2Coding Ligature, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  none: "0"
  hairline: "0.125rem"
spacing:
  cell-mobile: "2.25rem"
  cell-desktop: "2.75rem"
  row-gap: "0.3cell"
components:
  nav-link-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "40px"
    padding: "0 12px"
  manuscript-sheet:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  feed-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    size: "40px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
---

# Design System: anveloper.dev

<!-- 마지막 확인 2026-12-15. 원고지 스킨(기본)만 기록한다. 클래식 스킨(light/dark/korean/terminal)은 이전 디자인의 보관본이라 새 규칙을 따르지 않는다. -->

## Overview

**Creative North Star: "원고지"**

사이트 전체가 한 묶음의 원고지다. 이름과 문구는 칸마다 한 글자씩 적히고, 작업물은 카드 격자가 아니라 원고 한 장씩 "납품"된다. 모든 크기와 간격은 원고지 한 칸(`--cell`)을 단위로 센다.

글을 읽는 페이지는 조용하다. 원고지는 제목 칸과 괘선에만 남고, 본문은 Pretendard로 읽기 편하게 둔다. 빨간 교정펜은 방금 도착한 한 장과 키보드 포커스에만 쓴다.

**Key Characteristics:**

- 초록 괘선 칸에 한 글자씩 쓰는 제목
- 끌어서 넘기는 원고 묶음과 맨 앞 장의 빨간 도장
- 그림자 없이 괘선과 면으로만 나누는 평면
- 차가운 흰 종이 바탕 (크림색이 아니다)

## Colors

종이·괘선·잉크·연필의 문구류 팔레트에 교정펜 빨강 하나.

### Primary

- **괘선 초록** (#6fa287): 원고지 칸, 헤더·푸터의 2px 괘선, 원고 장의 테두리.
- **교정펜 빨강** (#d7262b): 납품 도장과 `:focus-visible` 외곽선에만.

### Neutral

- **종이** (#f7f8f4): 페이지 바탕.
- **잉크** (#16202e): 본문과 제목, 선택된 내비게이션 칸의 면.
- **연필** (#5f6663): 보조 텍스트 (종이 위 대비 4.5:1 이상).
- **연한 괘선** (#c4dacb): 목록 구분선, 태그 테두리.
- **원고 흰색** (#ffffff): 원고 한 장의 면.
- **링크 초록** (#2f6b4a): 본문 링크 등 공용 컴포넌트의 강조색 (`--primary-sky`).

### Named Rules

**The 교정펜 Rule.** 빨강은 방금 도착한 한 항목과 포커스에만 쓴다. 화면에 빨강이 둘 이상 보이면 규칙 위반이다.

## Typography

**Display Font:** 마루부리 (MaruBuri Sheet, KS X 1001 한글 2350자 서브셋 → 없는 글자는 원본 MaruBuri로 폴백). 칸 글자와 h1~h3에 쓴다.
**Body Font:** Pretendard Variable. **Code Font:** D2Coding Ligature (코드에만).

### Hierarchy

- **Cell name** (700, 칸 크기 4.5~5.5rem 안의 3rem): 홈 첫 장의 이름.
- **Cell line** (400, 칸 2.25~2.75rem 안의 1.125~1.5rem): 첫 장의 문구, 페이지 제목 칸(700).
- **Headline** (700, 1.25~1.5rem): 원고 장 제목, 본문 h2·h3.
- **Body** (400, 1rem, 1.625): 본문.
- **Label** (600, 0.875rem): 목록의 항목 이름(Front-End, Email 등).

### Named Rules

**The 한 칸 한 글자 Rule.** 칸 제목은 한 칸에 한 글자, 공백은 빈 칸이다. 칸 글자는 장식이므로 `aria-hidden`이고, 같은 문장을 `sr-only`로 함께 둔다.

## Layout

본문 폭 56rem(`max-w-4xl`) 한 줄, 좌우 여백 1.25rem → 2rem → 3rem → 4rem (sm 480 / md 720 / lg 976). 칸 크기는 2.25rem, md 이상에서 2.75rem. 칸 줄의 폭은 `round(down, 100%, var(--cell))`로 칸의 배수에 맞춰 오른쪽 끝이 반 칸으로 잘리지 않게 한다. 섹션 사이 간격은 칸 2개. 목록은 `9rem | 1fr` 두 열(sm 이상), 모바일은 한 열.

## Elevation & Depth

그림자를 쓰지 않는다. 깊이는 괘선(1~2px)과 면(종이 / 원고 흰색 / 잉크 면)으로만 나눈다.

## Shapes

모서리는 직각(0) 또는 머리카락 두께(0.125rem). 도장만 원(`border-radius: 9999px`)이다. 태그도 각진 괘선 칸이다.

## Components

- **칸 (Cells):** 괘선 1px 칸이 이어지고, 줄의 남은 자리는 괘선 배경(`.ms-fill`)으로 채운다. 줄 사이 간격은 칸의 0.3배.
- **헤더:** 높이 56px, 아래 2px 괘선. 로고는 "안성진" 세 칸. 선택된 링크는 잉크 면, 호버는 연필 밑줄. 오른쪽 끝에 스킨 선택.
- **원고 묶음 (signature):** 가로 스크롤 + scroll-snap. 마우스는 끌기, 터치는 스와이프, 키보드는 ←/→, 이전·다음 버튼(40px 칸 두 개)과 `n / N` 표시. 원고 한 장은 흰 면 + 2px 괘선, 머리 칸에 기간·역할. 맨 앞 장에만 빨간 원형 도장("납품" 또는 "진행" + 시작 연월), 나머지 장은 불투명도 70%.
- **하단 띠:** 위 2px 괘선, 이름·링크·연도 세 칸.
- **목록:** 연한 괘선으로 나눈 행, 위아래 0.75rem.
- **숙련도:** 원고지 세 칸 중 채운 칸 수.

## Do's and Don'ts

### Do:

- **Do** 새 페이지 제목을 `PageHeader`의 `sheetTitle`(한글)로 칸에 쓴다.
- **Do** 크기와 간격을 `--cell`의 배수로 정한다.
- **Do** 등장 모션은 첫 장의 잉크 한 번(글자당 22ms 지연)과 도장 한 번만 둔다.

### Don't:

- **Don't** 그림자, 그라데이션, 둥근 카드 격자를 쓰지 않는다.
- **Don't** 빨강(#d7262b)을 장식이나 강조 텍스트에 쓰지 않는다.
- **Don't** 제목 위에 대문자 라벨(eyebrow)을 달지 않는다.
- **Don't** 칸 글자를 보조 기술에 노출하지 않는다 (sr-only 문장을 따로 둔다).
