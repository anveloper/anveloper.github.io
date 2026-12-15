---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/projects/page.tsx","app/layout.tsx"]
---

# Surface brief: anveloper.dev 전체 (manuscript skin)

- Scope: 사이트 전체의 새 기본 스킨. 기존 레이아웃과 4개 테마는 "클래식" 스킨으로 전환 가능하게 보존.
- Mode: Experience (홈·프로젝트), Read (글 목록·상세, About 등 문서형 페이지).
- Audience: 채용 담당자와 글 읽는 개발자, 같은 비중.
- Job: 누구인지·무엇을 만들었는지를 원고처럼 읽히게 하고, 글은 조용히 읽힌다.
- Constraints: 정적 export, JS 없이 콘텐츠 표시, 키보드·터치·reduced motion, MDX 구조 유지, 사실 문구 유지.

## Direction contract

THESIS: 사이트는 한 묶음의 원고지다. 개발자 포트폴리오의 카드 격자 대신, 작업물이 원고 한 장씩 "납품"된다. 모든 크기와 여백은 원고지 한 칸 단위로 센다.

OWN-WORLD: 차가운 흰 종이(#F7F8F4), 초록 괘선(#6FA287), 남색 잉크(#16202E), 연필 회색(#8A8F8C), 교정펜 빨강(#D7262B)은 방금 도착한 한 항목과 포커스에만. 제목은 마루부리를 칸마다 한 글자, 본문·UI는 Pretendard, 코드는 D2Coding. 상태는 원고지 어휘: 호버는 연필 밑줄, 선택은 칸 채움, 포커스는 빨간 교정 동그라미. 모든 페이지 끝에 같은 원고지 하단 띠(장 번호, 날짜, anveloper.dev).

STORY: 방문자는 첫 장에서 이름과 문구를 원고 칸으로 읽고, 원고 묶음을 끌어 프로젝트를 한 장씩 받아 보고(날짜·구분·제목·요약), 글 목록에서 원고 목차처럼 글을 골라 조용한 괘선 위에서 읽고, 하단 띠에서 연락처로 간다.

FIRST VIEWPORT: 상단 괘선 한 줄의 내비게이션. 그 아래 가로 폭 전체의 원고지 4행: 1행 "안성진" 큰 칸, 2·3행 문구 두 줄. 그 아래 "원고를 끌어 다음 프로젝트를 받으세요 · 1 / N" 연필 안내와 가로 원고 묶음(드래그·스와이프·←/→ 키). 맨 앞 원고에 빨간 "납품" 도장. 모바일은 칸 수를 줄여 같은 구성.

FORM: 원고지(한국 원고지·교정 부호·원고 납품), 내 grounded 목록 6번째, seed:45d207599b4a5aa3.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions
- 다크 모드: 원고지 스킨은 종이(밝은 면) 하나. 어두운 화면이 필요하면 클래식 스킨의 다크·터미널을 쓴다.
