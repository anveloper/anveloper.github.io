"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type FeedProject = {
  slug: string;
  title: string;
  period: string;
  role: string;
  group: string;
  summary: string;
  image: string | null;
};

/**
 * 원고 묶음 — 끌거나(마우스), 밀거나(터치), ←/→ 로 넘기면 다음 프로젝트 원고가 도착하고
 * 맨 앞 원고에만 빨간 도장이 찍힌다. JS 가 없어도 가로 스크롤 목록으로 읽힌다.
 */
export const ProjectFeed = ({ projects }: { projects: FeedProject[] }) => {
  const listRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const step = () => {
    const list = listRef.current;
    const first = list?.firstElementChild as HTMLElement | null;
    if (!list || !first) return 1;
    return first.offsetWidth + parseFloat(getComputedStyle(list).columnGap || "0");
  };

  const goTo = useCallback(
    (index: number) => {
      const list = listRef.current;
      if (!list) return;
      const i = Math.max(0, Math.min(projects.length - 1, index));
      list.scrollTo({ left: i * step(), behavior: "smooth" });
    },
    [projects.length]
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(Math.round(list.scrollLeft / step())));
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", onScroll);
    };
  }, []);

  // 터치는 브라우저 기본 스크롤에 맡기고, 마우스만 끌기로 넘긴다
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !listRef.current) return;
    drag.current = { x: e.clientX, left: listRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const list = listRef.current;
    if (!d || !list) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      setDragging(true);
      list.setPointerCapture(e.pointerId);
    }
    if (d.moved) list.scrollLeft = d.left - dx;
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved || !listRef.current) return;
    setDragging(false);
    goTo(Math.round(listRef.current.scrollLeft / step()));
    // 끌기 직후의 click 이 링크 이동으로 이어지지 않게 한 번 막는다
    const block = (ev: Event) => ev.preventDefault();
    listRef.current.addEventListener("click", block, { capture: true, once: true });
    setTimeout(() => listRef.current?.removeEventListener("click", block, { capture: true }), 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>원고를 끌거나 넘겨서 다음 프로젝트를 받아 보세요</p>
        <div className="flex items-center gap-1 shrink-0">
          <span className="tabular-nums mr-1" aria-live="polite">
            {active + 1} / {projects.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="이전 원고"
            className="size-10 inline-flex items-center justify-center border border-(--rule) text-foreground disabled:opacity-35"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === projects.length - 1}
            aria-label="다음 원고"
            className="-ml-px size-10 inline-flex items-center justify-center border border-(--rule) text-foreground disabled:opacity-35"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <ul
        ref={listRef}
        tabIndex={0}
        aria-label="프로젝트 원고 묶음"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={cn(
          "flex gap-4 md:gap-6 overflow-x-auto overscroll-x-contain pb-4 -mx-5 px-5 scroll-px-5 sm:mx-0 sm:px-0 sm:scroll-px-0",
          "[scrollbar-width:thin] select-none",
          dragging ? "cursor-grabbing" : "cursor-grab snap-x snap-mandatory"
        )}
      >
        {projects.map((p, i) => {
          const ongoing = p.period.includes("진행");
          // "2023.03 ~ 2024.01 (Cafe24 연동 유지보수 지속)" → 괄호 앞까지만 머리 칸에
          const period = p.period.split(" (")[0];
          return (
            <li
              key={p.slug}
              className={cn(
                "relative shrink-0 snap-start w-[82vw] max-w-[25rem] sm:w-[25rem] bg-card border-2 border-(--rule) p-4 md:p-5",
                "flex flex-col transition-opacity duration-300",
                i !== active && "opacity-70"
              )}
            >
              {/* 원고 머리 칸 — 출처(기간·역할) */}
              <dl className="grid grid-cols-[auto_1fr] border border-(--rule) text-xs text-muted-foreground">
                <dt className="sr-only">기간</dt>
                <dd className="px-2 py-1.5 border-r border-(--rule) tabular-nums whitespace-nowrap">{period}</dd>
                <dt className="sr-only">역할</dt>
                <dd className="px-2 py-1.5 truncate">{p.role || p.group}</dd>
              </dl>
              <h3 className="mt-4 font-serif font-bold text-xl md:text-2xl leading-snug text-foreground">
                <Link
                  href={`/projects/${p.slug}`}
                  draggable={false}
                  className="after:absolute after:inset-0 hover:underline decoration-(--pencil) decoration-1"
                >
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">{p.summary}</p>
              <div className="mt-auto pt-4">
                <div className="relative h-36 md:h-40 border border-(--rule-soft) bg-background flex items-center justify-center">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt=""
                      width={320}
                      height={160}
                      loading="lazy"
                      draggable={false}
                      className="max-h-full max-w-full w-auto object-contain p-2"
                    />
                  ) : (
                    <span className="font-serif text-4xl text-(--rule-soft)" aria-hidden>
                      {Array.from(p.title)[0]}
                    </span>
                  )}
                  {i === active && (
                    <span
                      key={active}
                      aria-hidden
                      className="ms-stamp pointer-events-none absolute -right-2 -top-8 size-20 md:size-24 rounded-full border-[3px] border-(--proof) text-(--proof) flex flex-col items-center justify-center font-bold"
                    >
                      <span className="text-lg md:text-xl leading-none">{ongoing ? "진행" : "납품"}</span>
                      <span className="mt-1 text-xs tabular-nums">{period.split(" ")[0]}</span>
                    </span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
