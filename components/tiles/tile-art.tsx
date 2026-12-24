import type { ProjectTile, TileFit } from "@/lib/project-tiles";
import { cn } from "@/lib/utils";

const fitClass: Record<TileFit, string> = {
  screen: "left-[6%] top-0 w-[88%] h-full object-cover object-left-top rounded-t-lg",
  cover: "inset-0 size-full object-cover",
  contain: "inset-0 size-full object-contain p-[4%]",
};

type TileArtProps = { tile: ProjectTile; eager?: boolean; className?: string };

/** 타일의 그림 면. 제목이 항상 곁에 있어 이미지는 장식으로 둔다 */
export const TileArt = ({ tile, eager = false, className }: TileArtProps) => (
  <div data-progress className={cn("relative overflow-hidden", className)}>
    {tile.image ? (
      <img
        src={tile.image}
        alt=""
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "absolute max-w-none transition-transform duration-500 ease-out group-hover:scale-[1.025]",
          fitClass[tile.fit]
        )}
      />
    ) : (
      <span aria-hidden className="flex size-full items-center justify-center p-6 text-center text-xl font-bold">
        {tile.title}
      </span>
    )}
  </div>
);
