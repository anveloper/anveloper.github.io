import { Skin } from "@/components/skin";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  /** 작업 타일 스킨에서 쓰는 한글 제목 (없으면 title) */
  koTitle?: string;
  description?: string;
  /** 헤더 우측에 배치할 액션 영역 (필터 버튼 등) */
  action?: React.ReactNode;
  className?: string;
};

/** 내부 페이지 공용 헤더 — 페이지 타이틀 + 서브타이틀 단일 소스 */
export const PageHeader = ({ title, koTitle, description, action, className }: PageHeaderProps) => {
  const header = (heading: string) => (
    <header className={cn("mb-8 md:mb-12 flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight text-balance">{heading}</h1>
        {description && <p className="text-sm md:text-base text-muted-foreground mt-1.5">{description}</p>}
      </div>
      {action}
    </header>
  );
  return <Skin tiles={header(koTitle ?? title)} classic={header(title)} />;
};
