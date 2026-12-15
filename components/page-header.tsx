import { SheetHeading } from "@/components/manuscript/sheet-heading";
import { Skin } from "@/components/skin";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  /** 원고지 스킨에서 칸에 쓰는 한글 제목 (없으면 title) */
  sheetTitle?: string;
  description?: string;
  /** 헤더 우측에 배치할 액션 영역 (필터 버튼 등) */
  action?: React.ReactNode;
  className?: string;
};

/** 내부 페이지 공용 헤더 — 페이지 타이틀 + 서브타이틀 단일 소스 */
export const PageHeader = ({ title, sheetTitle, description, action, className }: PageHeaderProps) => (
  <Skin
    manuscript={
      <header className={cn("mb-8 md:mb-12", className)}>
        <div className="flex items-end justify-between gap-4">
          <SheetHeading as="h1" title={sheetTitle ?? title} className="min-w-0 flex-1" />
          {action}
        </div>
        {description && <p className="mt-3 text-sm md:text-base text-muted-foreground">{description}</p>}
      </header>
    }
    classic={
      <header className={cn("mb-8 md:mb-12 flex items-start justify-between gap-4", className)}>
        <div className="min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight text-balance">{title}</h1>
          {description && <p className="text-sm md:text-base text-muted-foreground mt-1.5">{description}</p>}
        </div>
        {action}
      </header>
    }
  />
);
