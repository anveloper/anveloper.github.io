# 2026-12-15 원고지 리디자인

브랜치 `feature/redesign-2027`. 사이트 전체의 기본 디자인을 "원고지" 스킨으로 새로 만들고, 이전 디자인과 4개 테마는 "클래식" 스킨으로 보존했다.

## 결정 (사용자 확인)

- 범위: 사이트 전체. 기존 개별 요소(로고 애니메이션, 타이핑 문장)는 유지하지 않는다.
- 보존 방식: 스킨 전환. 새 디자인이 기본, 클래식은 스킨 선택에서 고른다.
- 방문자: 채용 담당자와 글 읽는 개발자, 같은 비중.
- 드래그 연출: 홈과 프로젝트 페이지.
- 방향: Impeccable 방향 추첨(seed:45d207599b4a5aa3)의 "원고지"를 선택. 결정 기록은 `.impeccable/surfaces/app-page-tsx.md`.

## feat

- 원고지 스킨: `components/manuscript/` (헤더, 하단 띠, 칸, 칸 제목, 원고 묶음, 홈).
- 원고 묶음: 마우스 끌기, 터치 스와이프, ←/→, 이전·다음 버튼. 맨 앞 장에 "납품"(기간에 "진행"이 있으면 "진행") 도장.
- `Skin` 컴포넌트: 두 스킨을 정적 HTML 에 모두 넣고 CSS 로 하나만 보인다. JS 가 없어도 원고지가 보인다.
- 기술 페이지 원고지 판: 숙련도를 세 칸 중 채운 칸으로 표시.
- 404 원고지 판.

## fix

- 스킨 저장 키를 `theme` → `skin` 으로 바꿨다. 옛 코드가 방문만 해도 `theme=light/dark` 를 자동 저장했기 때문에, 그 값을 따르면 재방문자가 모두 클래식으로 보인다. 새 코드는 사용자가 직접 고를 때만 저장한다.

## style

- 원고지 팔레트(종이 #f7f8f4, 괘선 #6fa287, 잉크 #16202e, 연필 #5f6663, 교정펜 #d7262b)를 CSS 변수로 공용 컴포넌트에 적용.
- 원고지 스킨의 h1~h3 은 마루부리, 태그는 각진 괘선 칸.
- 마루부리 서브셋(KS X 1001 한글 2350자 + 사이트 사용 글자): Bold 452KB → 211KB, Regular 434KB → 201KB. 재생성:
  `uvx --from fonttools --with brotli pyftsubset public/fonts/MaruBuri-Bold.woff2 --text-file=<글자 목록> --flavor=woff2 --layout-features='*' --output-file=public/fonts/MaruBuri-Bold-subset.woff2`

## docs

- `PRODUCT.md`(제품 정보), `DESIGN.md` + `.impeccable/design.json`(원고지 디자인 규칙) 추가. CLAUDE.md·README 갱신.

## 남긴 것

- 페이지 전환을 "원고지 한 장 넘김"으로 알리는 연출은 하지 않았다 (Next 클라이언트 내비게이션이라 문서 간 View Transition 을 쓸 수 없다).
- 원고지 스킨은 밝은 종이 하나다. 어두운 화면은 클래식 다크·터미널을 쓴다.
- 모바일에서 첫 장 문구는 원고지처럼 칸 단위로 줄이 바뀌어 낱말 중간에서 끊길 수 있다 (보조 기술에는 문장 그대로 읽힌다).
