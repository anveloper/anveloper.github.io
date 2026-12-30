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

    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return null;
};
