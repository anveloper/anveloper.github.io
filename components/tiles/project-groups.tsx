import { TileArt } from "@/components/tiles/tile-art";
import { categoryGroups } from "@/lib/project-groups";
import type { ProjectTile } from "@/lib/project-tiles";
import Link from "next/link";

/** 프로젝트 전체 목록 — 분류별 같은 크기의 타일. 개수가 늘어도 줄만 늘어난다 */
export const ProjectGroups = ({ tiles }: { tiles: ProjectTile[] }) => {
  const known = new Set(categoryGroups.map((g) => g.key));
  const groups = [
    ...categoryGroups.map((g) => ({ ...g, items: tiles.filter((t) => t.category === g.key) })),
    { key: "etc", title: "기타", items: tiles.filter((t) => !known.has(t.category)) },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <nav aria-label="프로젝트 분류" className="mb-10 flex flex-wrap gap-2">
        {groups.map((g) => (
          <a
            key={g.key}
            href={`#${g.key}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-muted px-4 font-medium hover:bg-foreground hover:text-background"
          >
            {g.title}
            <span className="tabular-nums opacity-70">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="space-y-16 md:space-y-20">
        {groups.map((g) => (
          <section key={g.key} id={g.key} aria-labelledby={`${g.key}-title`} className="scroll-mt-24">
            <h2 id={`${g.key}-title`} className="mb-6 text-2xl font-bold tracking-tight">
              {g.title}
            </h2>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((tile) => (
                <li key={tile.slug}>
                  <Link href={`/projects/${tile.slug}`} className="group block">
                    <div
                      style={{ backgroundColor: tile.color }}
                      className={`flex aspect-[16/10] overflow-hidden rounded-xl ${tile.fit === "screen" ? "pt-[6%]" : ""}`}
                    >
                      <TileArt tile={tile} className="scan-blinds flex-1" />
                    </div>
                    <h3 className="mt-4 text-lg leading-snug font-bold underline-offset-4 decoration-2 group-hover:underline">
                      {tile.title}
                    </h3>
                    <p className="mt-1 leading-relaxed">{tile.summary}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <span className="block tabular-nums">{tile.period}</span>
                      {tile.role}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
};
