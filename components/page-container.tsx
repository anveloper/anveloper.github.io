import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: React.ReactNode;
  className?: string;
  /** 작업 타일 스킨의 폭 — wide: 타일·카드 격자, reading: 글 본문. 클래식은 항상 4xl */
  width?: "default" | "wide" | "reading";
};

export const PageContainer = ({ children, className, width = "default" }: PageContainerProps) => {
  return (
    <div
      className={cn(
        // 기본 패딩: NavBar 공간 확보
        "pt-20 pb-16 px-5",
        // 반응형 패딩
        "sm:px-8 md:px-12 lg:px-16 md:pt-24 md:pb-24",
        "min-h-screen",
        className
      )}
    >
      <div data-width={width} className="page-inner w-full max-w-4xl mx-auto">
        {children}
      </div>
    </div>
  );
};
