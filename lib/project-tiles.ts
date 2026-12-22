import { existsSync } from "fs";
import path from "path";

/**
 * screen: 화면 캡처 — 여백을 두고 위쪽부터 보이며 아래는 타일 밖으로 잘린다
 * cover: 그림이 면을 꽉 채운다 / contain: 로고·캐릭터를 자르지 않고 가운데 놓는다
 */
const fits = ["screen", "cover", "contain"] as const;
export type TileFit = (typeof fits)[number];

export type ProjectTile = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  role: string;
  category: string;
  image: string | null;
  color: string;
  ink: string;
  fit: TileFit;
  /** frontmatter 에 `tile` 이 있다 = 홈 타일 후보 */
  featured: boolean;
};

export type ProjectEntry = {
  slug: string;
  frontmatter: Record<string, unknown>;
  thumbnail: string | null;
  icon: string | null;
};

const INK = "#17211d";
const FALLBACK_COLOR = "#eef1ef";

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** 타일 색 위의 글자색 — 흰색과 잉크 중 대비가 큰 쪽 */
const inkOn = (hex: string) => {
  const l = luminance(hex);
  return 1.05 / (l + 0.05) > (l + 0.05) / (luminance(INK) + 0.05) ? "#ffffff" : INK;
};

/** frontmatter 의 `tile` 을 검사한다. 오타는 깨진 타일로 배포되는 대신 빌드에서 멈춘다 */
const parseTile = (slug: string, raw: unknown) => {
  const { image, color, fit = "screen" } = raw as { image?: string; color?: string; fit?: string };
  const fail = (why: string) => new Error(`_projects/${slug}: tile.${why}`);

  const src = `/images/projects/${slug}/${image}`;
  if (!image || !existsSync(path.join(process.cwd(), "public", src)))
    throw fail(`image 파일이 없습니다 (public${src})`);
  if (!color || !/^#[0-9a-f]{6}$/i.test(color)) throw fail(`color 는 "#rrggbb" 형식이어야 합니다 (${color})`);
  if (!fits.includes(fit as TileFit)) throw fail(`fit 은 ${fits.join(" | ")} 중 하나여야 합니다 (${fit})`);
  return { image: src, color, fit: fit as TileFit };
};

export const toProjectTile = ({ slug, frontmatter: f, thumbnail, icon }: ProjectEntry): ProjectTile => {
  const featured = Boolean(f.tile);
  const art = featured
    ? parseTile(slug, f.tile)
    : { image: thumbnail ?? icon, color: FALLBACK_COLOR, fit: (thumbnail ? "cover" : "contain") as TileFit };

  return {
    slug,
    title: String(f.title ?? slug).replace(/\s*\(.*\)$/, ""),
    summary: String(f.summary ?? f.description ?? ""),
    period: String(f.period ?? f.date ?? "").split(" (")[0],
    role: String(f.role ?? ""),
    category: String(f.category ?? ""),
    ...art,
    ink: inkOn(art.color),
    featured,
  };
};
