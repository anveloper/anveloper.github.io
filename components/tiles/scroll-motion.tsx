"use client";

import { clamp } from "@/lib/scanlines";
import { useEffect } from "react";

/**
 * `data-progress` 요소에 화면 진입 정도(0 ~ 1)를 `--p` 로 넣는다. 모양은 CSS 가 정한다.
 * CSS 기본값이 `var(--p, 1)` 이라 JS 가 없으면 모두 다 보인 상태다.
 */
export const ScrollMotion = () => {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const items = [...document.querySelectorAll<HTMLElement>(".skin-tiles [data-progress]")];
      const values = items.map((el) => clamp((1 - el.getBoundingClientRect().top / innerHeight) / 0.3));
      items.forEach((el, i) => el.style.setProperty("--p", values[i].toFixed(3)));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    // 고정된 패널은 다른 패널 뒤에 있어도 화면 안으로 계산돼, 탭으로 이동하면 직접 그 자리로 옮겨야 한다
    const reveal = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      const panel = target.closest<HTMLElement>(".scan-panel");
      const list = panel?.parentElement;
      if (!panel || !list || !target.matches(":focus-visible") || getComputedStyle(panel).position !== "sticky") return;
      const index = [...list.children].indexOf(panel);
      scrollTo({ top: list.getBoundingClientRect().top + scrollY + index * panel.offsetHeight });
    };

    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    document.addEventListener("focusin", reveal);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      document.removeEventListener("focusin", reveal);
    };
  }, []);

  return null;
};
