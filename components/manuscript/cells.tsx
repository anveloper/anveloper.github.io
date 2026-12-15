import { cn } from "@/lib/utils";

type CellsProps = {
  /** 한 줄 = 한 행. 줄이 칸 수보다 길면 다음 행으로 넘어간다 */
  lines: string[];
  /** 둘째 줄부터 원고지처럼 첫 칸을 비운다 */
  indent?: boolean;
  /** 글자가 칸에 잉크처럼 앉는 등장 모션 */
  ink?: boolean;
  className?: string;
  cellClassName?: string;
};

/** 원고지 칸 — 한 칸에 한 글자. 남은 칸은 괘선 배경으로 채운다 */
export const Cells = ({ lines, indent = false, ink = false, className, cellClassName }: CellsProps) => {
  let n = 0;
  return (
    <div className={cn("ms-cells", className)} aria-hidden>
      {lines.map((line, row) => (
        <div key={row} className="contents">
          {row > 0 && <span className="ms-break" />}
          {indent && row > 0 && <span className="ms-cell" />}
          {Array.from(line).map((ch, i) => (
            <span key={i} className={cn("ms-cell", cellClassName)}>
              {ch !== " " && (
                <span
                  className={ink ? "ms-ink" : undefined}
                  style={ink ? ({ "--i": n++ } as React.CSSProperties) : undefined}
                >
                  {ch}
                </span>
              )}
            </span>
          ))}
          <span className="ms-fill" />
        </div>
      ))}
    </div>
  );
};
