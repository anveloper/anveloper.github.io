---
name: anveloper.dev
description: 웹 개발자 안성진의 포트폴리오·기술 블로그 — 기본 스킨
colors:
  background: "#ffffff"
  ink: "#17211d"
  muted-ink: "#55615c"
  wash: "#eef1ef"
  border: "#d9dfdc"
  link-green: "#0d5c43"
  deep: "#07261d"
  scanline: "#8fe0b6"
typography:
  headline:
    fontFamily: "Pretendard Variable, sans-serif"
    fontSize: "clamp(1.75rem, 1.35rem + 1.6vw, 2.45rem)"
    fontWeight: 750
    lineHeight: 1.32
  title:
    fontFamily: "Pretendard Variable, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
  body:
    fontFamily: "Pretendard Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  article:
    fontFamily: "Pretendard Variable, sans-serif"
    fontSize: "1.06rem"
    lineHeight: 1.85
  code:
    fontFamily: "D2Coding Ligature, monospace"
    fontSize: "0.875rem"
    lineHeight: 1.7
rounded:
  image: "0.75rem"
  tile: "1rem"
---

# Design System: anveloper.dev

<!-- 마지막 확인 2026-12-24. 기본 스킨만 기록한다. 클래식 스킨(light/dark/korean/terminal)은 이전 디자인의 보관본이라 이 규칙을 따르지 않는다. -->

## Overview

가로선이 주제다. 홈은 크게 확대한 고리 행성으로 시작하고, 스크롤에 따라 행성이 작아졌다가 조준경, `</>`, AN으로 바뀌며 이력을 이야기하고, 이어서 프로젝트가 한 화면에 카드 하나씩 자기 색으로 나온다. 헤더와 푸터는 모든 페이지에서 짙은 초록이고, 글과 목록은 흰 바탕에서 조용히 읽힌다.

## Colors

- 사이트 자체의 색은 흰색, 잉크, 옅은 회녹색(wash)뿐이다. 링크와 포커스만 초록(#0d5c43)이며 글 삽화의 초록과 맞춘다.
- 짙은 초록(`.tone-deep`)은 헤더, 홈 첫 구간, 푸터에만 쓴다. 그 안에서는 색 변수가 통째로 바뀐다.
- 패널·타일 색은 프로젝트의 `tile.color`가 정한다. 그 위의 글자색은 흰색과 잉크 중 대비가 큰 쪽을 코드가 고른다 (`lib/project-tiles.ts`).

## Typography

- 서체는 Pretendard 하나, 코드만 D2Coding.
- 기본 스킨의 루트 크기는 17px(106.25%). 본문 글은 약 18px, 줄 간격 1.85.
- 가장 큰 글자는 약 42px. 이보다 키우지 않는다.

## Layout

| 폭 (`PageContainer width`) | 크기    | 쓰는 곳                |
| -------------------------- | ------- | ---------------------- |
| `wide`                     | 75rem   | 홈, 프로젝트, 글 목록  |
| `default`                  | 56rem   | 소개, 기술, 이력, 연락 |
| `reading`                  | 42.5rem | 글·프로젝트 상세       |

## Components

- **선 그림 이력** (`scanline-story`, `lib/scanlines.ts`): 문장과 그림은 `lib/timeline-data.ts`의 `story`가 정한다. 새 모양은 `shapes`에 "이 점이 칠해지는가" 함수를 하나 더하면 된다. 첫 화면은 첫 모양을 확대한 그림이고, 스크롤하면 줄이 물결쳤다가 몇 초 안에 멈춘다. 뜻 없는 무작위 선은 화면 오류처럼 보이므로 쓰지 않는다.
- **프로젝트 패널** (`project-panels`): 최신순 6개까지. 한 화면에 카드 하나가 다 보이고, 카드 사이에는 짙은 초록 간격이 있다. 넘어갈 때는 앞 카드가 작아지며 물러나고 다음 카드가 줄무늬 가장자리(`stripe-edge`)로 덮는다. 멈춘 상태에서는 아무것도 겹치지 않는다. 눈금은 몇 번째인지 보여 준다.
- **섹션 맞춤** (`app/globals.css`의 `scroll-snap`): 홈은 첫 화면, 이력, 프로젝트마다 스크롤이 맞춰 멈춘다. 긴 글·경력 영역 안에서는 자유롭게 움직인다. 화면 높이가 600px보다 낮으면 끈다.
- **블라인드** (`.scan-blinds`, `scroll-motion`): `data-progress` 요소에 진입 정도가 `--p`로 들어가고, 이미지가 가로줄로 열린다. 프로젝트 카드에서는 카드가 도착한 뒤 0.9초 동안 열린다.
- **프로젝트 목록** (`project-groups`): 분류별로 같은 크기의 타일. 개수가 늘면 줄만 늘어난다. 위쪽 분류 링크로 바로 이동한다.
- **그림 면** (`tile-art`): `screen`(화면 캡처, 왼쪽 위 기준), `cover`(꽉 채움), `contain`(로고·캐릭터).
- **글 격자** (`post-grid`): 본문의 첫 이미지를 썸네일로 쓴다.

## Do's and Don'ts

- **Do** 타일에는 되도록 실제 제품 화면을 쓴다.
- **Do** 새 페이지 제목은 `PageHeader`의 `koTitle`(한글)로 적는다.
- **Don't** 큰 글자로 인상을 내지 않는다.
- **Don't** 그림자나 그라데이션 장식, 제목 위 대문자 라벨을 쓰지 않는다.
- **Do** 움직임은 `scripting: enabled`이고 `prefers-reduced-motion`이 꺼진 경우에만 켠다. 그 외에는 모두 펼친 정적 화면이다.
- **Don't** 글 본문에 스크롤 연출을 넣지 않는다.
- **Don't** 타일 색을 패널·타일 밖(본문, 버튼)에 쓰지 않는다.
