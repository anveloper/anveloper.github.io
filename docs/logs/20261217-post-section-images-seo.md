# 20261217 - 블로그 섹션 일러스트 및 글 SEO 보강

## feat

### 블로그 글 섹션별 일러스트 (posts)

- 19개 글(딸깍톤 회고 제외: 실제 사진이 있음)의 `## ` 섹션마다 일러스트 1장, 총 158장
  - 코드 펜스 안의 `## ` 와 참고·링크 목록 섹션은 제외
- 생성: Codex 플러그인(`codex-companion.mjs task --write`)의 내장 이미지 생성, 글당 한 작업, 2개씩 병렬
  - 고정 스타일: 3:2, 종이색 배경 #f7f8f4, 잉크 남색·초록·연초록 + 빨강 포인트 하나, 글자·로고 없음
  - Codex 는 PNG 와 `manifest.json`(파일·섹션 제목·한국어 alt)만 만들고 MDX 는 건드리지 않음
- 변환: `sips -Z 1280` → `cwebp -q 78 -m 6`, 평균 약 20KB, 최대 76KB (PNG 원본은 커밋하지 않음)
  - 다시 세기: `ls public/images/posts/*/*.webp | grep -v ttalkkakthon | xargs du -k`
- 삽입: 매니페스트를 읽어 해당 `## 제목` 바로 아래에 `![alt](/images/posts/{slug}/NN.webp)` (펜스 안 제목은 건너뜀)
- 158장 모두 시트로 훑어 글자 같은 결함이 없는 것을 확인

## fix

### 글 상세 SEO (seo)

라이브 점검(2026-12-17): robots·sitemap(40 URL)·canonical·`index, follow`·www/http/github.io 301 모두 정상.
남아 있던 것:

- 글 상세에 `og:image` 가 없었다 — `openGraph` 를 덮어쓰면서 루트의 `/og.png` 가 빠짐 → 첫 섹션 이미지, 없으면 `/og.png`
- 구조화 데이터 없음 → `BlogPosting` JSON-LD 추가 (`<` 이스케이프)
- 본문 첫 줄 `# 제목` 이 헤더 h1 과 겹쳐 h1 이 두 개, 제목이 화면에 두 번 → 렌더 전에 첫 h1 줄 제거 (TOC 도 같은 내용 기준)
- `og:url` 에 trailing slash 누락 → `/posts/{slug}/`

색인이 안 되는 이유에 대한 판단 (Search Console 화면은 직접 보지 않음):

- 주 원인이던 sitemap 301 은 2026-11-30 에 고쳤고 아직 재평가 기간
- 새 도메인·외부 링크 적음·마지막 글이 2026-04 → 구글이 「크롤링됨 - 현재 색인 생성되지 않음」으로 미루는 전형적인 조건
- 할 일: Search Console 「페이지 색인 생성」 제외 사유 확인, sitemap 재제출, 주요 글 URL 검사 → 색인 요청

## perf

- MDX 이미지 `loading="lazy"`, `decoding="async"`
