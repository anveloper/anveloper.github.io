import { TileArt } from "@/components/tiles/tile-art";
import type { ProjectTile } from "@/lib/project-tiles";
import Link from "next/link";

/** 홈의 프로젝트 — 한 화면에 카드 하나. 스크롤이 카드마다 맞춰 멈춘다. 개수는 데이터가 정한다 */
export const ProjectPanels = ({ tiles }: { tiles: ProjectTile[] }) => (
  <ul className="tone-deep bg-background">
    {tiles.map((tile, i) => (
      <li key={tile.slug} className="scan-panel">
        <div className="scan-card" style={{ backgroundColor: tile.color, color: tile.ink }}>
          <div
            data-progress
            className="mx-auto flex h-full max-w-[75rem] flex-col justify-center gap-7 md:gap-10"
            style={{ "--from": i / tiles.length, "--step": 1 / tiles.length } as React.CSSProperties}
          >
            <div aria-hidden className="scan-gauge" />
            <Link
              href={`/projects/${tile.slug}`}
              className="group grid gap-6 outline-offset-8 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-14"
            >
              <div>
                <h3 className="text-[1.6rem] leading-snug font-bold tracking-tight md:text-[2.1rem]">{tile.title}</h3>
                <p className="mt-2 max-w-[27em] md:mt-3 md:text-lg">{tile.summary}</p>
                <p className="mt-3 hidden md:block">
                  <span className="block tabular-nums">{tile.period}</span>
                  {tile.role}
                </p>
                <span className="mt-4 inline-block font-semibold underline decoration-2 underline-offset-4 group-hover:decoration-4 md:mt-6">
                  프로젝트 보기
                </span>
              </div>
              <TileArt
                tile={tile}
                className="scan-blinds aspect-[16/10] max-h-[42svh] w-full rounded-xl md:max-h-[max(14rem,32svh)] lg:max-h-[max(20rem,56svh)]"
              />
            </Link>
          </div>
        </div>
      </li>
    ))}
  </ul>
);
