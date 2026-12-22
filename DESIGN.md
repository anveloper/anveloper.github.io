---
name: anveloper.dev
description: 웹 개발자 안성진의 포트폴리오·기술 블로그 — 작업 타일 스킨
colors:
  background: "#ffffff"
  ink: "#17211d"
  muted-ink: "#55615c"
  wash: "#eef1ef"
  border: "#d9dfdc"
  link-green: "#0d5c43"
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

<!-- 마지막 확인 2026-12-22. 작업 타일 스킨(기본)만 기록한다. 클래식 스킨(light/dark/korean/terminal)은 이전 디자인의 보관본이라 이 규칙을 따르지 않는다. -->

## Overview

흰 바탕에 작업물만 색을 가진다. 프로젝트마다 고유한 색의 큰 타일이 실제 화면을 담고, 나머지(글, 이력, 본문)는 조용하다. 인상은 색과 이미지에서 나오고 글자 크기에서 나오지 않는다.

## Colors

- 사이트 자체의 색은 흰색, 잉크, 옅은 회녹색(wash)뿐이다. 링크와 포커스만 초록(#0d5c43)이며 글 삽화의 초록과 맞춘다.
- 타일 색은 프로젝트의 `tile.color`가 정한다. 그 위의 글자색은 흰색과 잉크 중 대비가 큰 쪽을 코드가 고른다 (`lib/project-tiles.ts`).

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

- **홈 타일** (`feature-tiles`): 3열에서 넓음·좁음 / 좁음·넓음이 번갈아 놓인다. 홀수 개면 마지막 타일이 한 줄을 채워, 몇 개든 빈칸이 없다. 최신순 6개까지.
- **프로젝트 목록** (`project-groups`): 분류별로 같은 크기의 타일. 개수가 늘면 줄만 늘어난다. 위쪽 분류 링크로 바로 이동한다.
- **그림 면** (`tile-art`): `screen`(화면 캡처, 왼쪽 위 기준), `cover`(꽉 채움), `contain`(로고·캐릭터).
- **글 격자** (`post-grid`): 본문의 첫 이미지를 썸네일로 쓴다.

## Do's and Don'ts

- **Do** 타일에는 되도록 실제 제품 화면을 쓴다.
- **Do** 새 페이지 제목은 `PageHeader`의 `koTitle`(한글)로 적는다.
- **Don't** 큰 글자로 인상을 내지 않는다.
- **Don't** 그림자나 그라데이션 장식, 제목 위 대문자 라벨을 쓰지 않는다.
- **Don't** 타일 색을 타일 밖(본문, 버튼)에 쓰지 않는다.
