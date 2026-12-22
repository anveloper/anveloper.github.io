/** 프로젝트 묶음 (표시 순서대로). key 는 MDX frontmatter 의 `category` 값과 일치한다 */
export const categoryGroups: { key: string; label: string; title: string }[] = [
  // label 은 클래식 스킨, title 은 작업 타일 스킨에서 쓴다
  { key: "company", label: "TILS AI", title: "회사 프로젝트" },
  { key: "side", label: "SIDE PROJECT", title: "사이드 프로젝트" },
  { key: "ssafy", label: "SSAFY", title: "SSAFY" },
];

export type HomeProject = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  icon: string | null;
};

export type HomeProjectGroup = {
  key: string;
  label: string;
  projects: HomeProject[];
};
