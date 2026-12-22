import { TileArt } from "@/components/tiles/tile-art";
import type { ProjectTile } from "@/lib/project-tiles";
import Link from "next/link";

/** 넓음·좁음 / 좁음·넓음이 번갈아 놓인다. 홀수 개의 마지막 타일은 한 줄을 채워 개수와 상관없이 빈칸이 없다 */
const spanClass = (index: number, total: number) => {
  if (index === total - 1 && total % 2 === 1) return "md:col-span-2 lg:col-span-3";
  return index % 4 === 0 || index % 4 === 3 ? "lg:col-span-2" : "";
};

/** 홈의 큰 타일 */
export const FeatureTiles = ({ tiles }: { tiles: ProjectTile[] }) => (
  <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
    {tiles.map((tile, i) => (
      <li key={tile.slug} className={spanClass(i, tiles.length)}>
        <Link
          href={`/projects/${tile.slug}`}
          style={{ backgroundColor: tile.color, color: tile.ink }}
          className="group flex h-[22rem] flex-col overflow-hidden rounded-2xl md:h-[25rem]"
        >
          <div className="px-6 pt-6 pb-5 md:px-7">
            <h3 className="text-[1.4rem] leading-snug font-bold tracking-tight underline-offset-4 decoration-2 group-hover:underline">
              {tile.title}
            </h3>
            <p className="mt-1 max-w-[27em] leading-normal">{tile.summary}</p>
          </div>
          <TileArt tile={tile} eager={i < 2} className="flex-1" />
        </Link>
      </li>
    ))}
  </ul>
);
