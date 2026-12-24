"use client";

import { clamp, drawScanlines, type ShapeName, TONES } from "@/lib/scanlines";
import { useEffect, useRef } from "react";

export type StoryStep = { text: string; period: string; shape: ShapeName };

const TONE_OPACITY = [1, 0.62, 0.34];
const INITIAL = { width: 1440, height: 900, flow: 0, stage: 0 };

/** 첫 화면의 흐르는 선이 스크롤에 따라 이력의 상징으로 차례로 바뀐다. children = 첫 화면 문구 */
export const ScanlineStory = ({ steps, children }: { steps: StoryStep[]; children: React.ReactNode }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const shapes = steps.map((s) => s.shape);
  const initial = drawScanlines({ ...INITIAL, shapes });

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const paths = [...svg.querySelectorAll("path")];
    const items = [...root.querySelectorAll<HTMLElement>("[data-step]")];
    const names = items.map((el) => el.dataset.step as ShapeName);
    let frame = 0;
    let flow = 0;
    let speed = 0.14;
    let lastScroll = scrollY;
    let lastTime = performance.now();
    let drawn = "";

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // 스크롤이 선을 밀고, 손을 떼면 몇 초 안에 멈춘다
      speed = Math.min(0.5, speed * Math.exp(-dt * 0.7) + Math.abs(scrollY - lastScroll) * 0.0004);
      lastScroll = scrollY;
      if (speed > 0.002) flow += speed * dt;

      const { clientWidth: width, clientHeight: height } = svg;
      const tops = items.map((el) => el.getBoundingClientRect().top / height);
      const enter = tops.map((top) => clamp((0.95 - top) / 0.6));
      const stage = enter.reduce((sum, n) => sum + n, 0);

      const key = `${width},${height},${stage.toFixed(4)},${tops.at(-1)?.toFixed(3)},${stage < 1 ? flow.toFixed(4) : ""}`;
      if (key === drawn || !width) return;
      drawn = key;

      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      drawScanlines({ width, height, flow, stage, shapes: names }).forEach((d, i) => {
        paths[i].setAttribute("d", d);
        paths[i].style.opacity = String(TONE_OPACITY[i] + (1 - TONE_OPACITY[i]) * clamp(stage));
      });
      // 좁은 화면에서는 문장이 그림 위로 지나가므로 닿기 전에 지운다
      items.forEach((el, i) => el.style.setProperty("--p", String(enter[i] * (1 - clamp((-tops[i] - 0.02) / 0.22)))));
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      lastTime = performance.now();
      lastScroll = scrollY;
      frame = requestAnimationFrame(tick);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="scan-story tone-deep relative bg-background text-foreground">
      <svg
        ref={svgRef}
        aria-hidden
        viewBox={`0 0 ${INITIAL.width} ${INITIAL.height}`}
        preserveAspectRatio="none"
        className="scan-art pointer-events-none w-full text-primary-sky"
      >
        {Array.from({ length: TONES }, (_, i) => (
          <path
            key={i}
            d={initial[i]}
            style={{ opacity: TONE_OPACITY[i] }}
            stroke="currentColor"
            strokeWidth={3}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="relative px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="mx-auto max-w-[75rem]">
          <div className="min-h-svh pt-28 md:pt-36">{children}</div>
          <ol aria-label="지나온 길">
            {steps.map((step) => (
              <li key={step.shape} data-step={step.shape} className="scan-step">
                <div className="max-w-[17em] text-[1.6rem] leading-snug font-bold tracking-tight md:text-[2.1rem]">
                  <p>{step.text}</p>
                  <p className="mt-3 text-base font-normal tracking-normal text-muted-foreground tabular-nums">
                    {step.period}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};
