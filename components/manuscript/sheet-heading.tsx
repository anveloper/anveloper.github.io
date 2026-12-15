import { Cells } from "@/components/manuscript/cells";
import { cn } from "@/lib/utils";
import Link from "next/link";

type SheetHeadingProps = {
  /** 칸에 쓰는 제목 (보조 기술에는 그대로 읽힌다) */
  title: string;
  as?: "h1" | "h2";
  href?: string;
  className?: string;
};

/** 원고지 제목 — 작은 칸에 한 글자씩. 칸은 장식이라 숨기고 제목 텍스트는 sr-only 로 둔다 */
export const SheetHeading = ({ title, as: Tag = "h2", href, className }: SheetHeadingProps) => (
  <div className={cn("flex items-end justify-between gap-4", className)}>
    <Tag className="min-w-0 flex-1">
      <span className="sr-only">{title}</span>
      <Cells
        lines={[title]}
        cellClassName={cn("font-bold", Tag === "h1" ? "text-xl md:text-2xl" : "text-base md:text-lg")}
      />
    </Tag>
    {href && (
      <Link
        href={href}
        className="shrink-0 inline-flex h-10 items-center text-sm text-foreground underline decoration-(--pencil) decoration-1 hover:decoration-(--ink)"
      >
        전체 보기
      </Link>
    )}
  </div>
);
