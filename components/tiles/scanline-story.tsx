"use client";

import { clamp, drawScanlines, type ShapeName } from "@/lib/scanlines";
import { useEffect, useRef } from "react";

export type StoryStep = { text: string; period: string; shape: ShapeName };

const INITIAL = { width: 1440, height: 900, sway: 0, phase: 0, stage: 0 };

/** 첫 화면의 큰 행성이 스크롤에 따라 작아지고, 이력의 상징으로 차례로 바뀐다. children = 첫 화면 문구 */
export const ScanlineStory = ({ steps, children }: { steps: StoryStep[]; children: React.ReactNode }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const shapes = steps.map((s) => s.shape);
  const initial = drawScanlines({ ...INITIAL, shapes });

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const path = svg.querySelector("path");
    if (!path) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-step]")];
    const names = items.map((el) => el.dataset.step as ShapeName);
    let frame = 0;
    let phase = 0;
    let speed = 0.14;
    let lastScroll = scrollY;
    let lastTime = performance.now();
    let drawn = "";
    let stage = -1;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // 스크롤이 줄을 흔들고, 손을 떼면 몇 초 안에 멈춘다
      speed = Math.min(0.5, speed * Math.exp(-dt * 0.7) + Math.abs(scrollY - lastScroll) * 0.0004);
      lastScroll = scrollY;
      if (speed < 0.002) speed = 0;
      phase += speed * dt * 12;

      const { clientWidth: width, clientHeight: height } = svg;
      const tops = items.map((el) => el.getBoundingClientRect().top / height);
      const enter = tops.map((top) => clamp((0.95 - top) / 0.6));
      const target = enter.reduce((sum, n) => sum + n, 0);
      // 스크롤은 섹션마다 빠르게 붙으므로, 그림은 뒤따라가며 바뀌는 과정을 보여 준다
      if (stage < 0 || Math.abs(target - stage) < 0.001) stage = target;
      else stage += (target - stage) * (1 - Math.exp(-dt * 4.5));

      const key = `${width},${height},${stage.toFixed(4)},${tops.at(-1)?.toFixed(3)},${stage < 1 ? phase.toFixed(4) : ""}`;
      if (key === drawn || !width) return;
      drawn = key;

      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const art = drawScanlines({ width, height, sway: speed * width * 0.08, phase, stage, shapes: names });
      path.setAttribute("d", art.d);
      path.setAttribute("stroke-width", String(art.thickness));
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
      {/* 그림이 이력 영역 안에서만 고정되게 가둔다 */}
      <div className="pointer-events-none absolute inset-0">
        <svg
          ref={svgRef}
          aria-hidden
          viewBox={`0 0 ${INITIAL.width} ${INITIAL.height}`}
          preserveAspectRatio="xMaxYMax slice"
          className="scan-art w-full text-primary-sky"
        >
          <path d={initial.d} stroke="currentColor" strokeWidth={initial.thickness} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="relative px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="mx-auto max-w-[75rem]">
          <div className="scan-intro min-h-svh pt-28 md:pt-36">{children}</div>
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
