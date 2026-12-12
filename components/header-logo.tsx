"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const logoTexts = ["anveloper.dev", "안녕하세요, 안성진입니다. ☺️", "오늘도 기분 좋은 하루되세요. 😊"] as const;

interface HeaderLogoProps {
  autoSwitch?: boolean;
  interval?: number;
  activeIndex?: number;
}

const HeaderLogo = ({ autoSwitch = true, interval = 3_000, activeIndex: controlledIndex }: HeaderLogoProps) => {
  const [internalIndex, setInternalIndex] = useState(0);

  useEffect(() => {
    if (!autoSwitch) return;
    const delay = internalIndex === 0 ? interval * 2 : interval;
    const timer = setTimeout(() => {
      setInternalIndex((prev) => (prev + 1) % logoTexts.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [autoSwitch, interval, internalIndex]);

  const activeIndex = autoSwitch ? internalIndex : (controlledIndex ?? 0);

  return (
    <Link
      href="/"
      aria-label="anveloper.dev 홈"
      className="min-w-0 flex-1 font-semibold text-foreground hover:text-primary-sky transition-colors whitespace-nowrap"
    >
      {/* 모바일 한 줄 헤더에는 긴 인사말이 들어가지 않아 도메인만 고정으로 보여준다 */}
      <span className="sm:hidden" aria-hidden="true">
        {logoTexts[0]}
      </span>
      <span className="hidden sm:block relative" aria-hidden="true">
        {logoTexts.map((text, textIdx) => {
          // 이모지(서로게이트 쌍)를 반으로 자르지 않도록 코드 포인트 단위로 나눈다 — 서버·클라이언트 하이드레이션 불일치 원인
          const chars = Array.from(text);
          const isActive = textIdx === activeIndex;
          return (
            <span key={text} className={textIdx === 0 ? "relative" : "absolute left-0 top-0"}>
              {chars.map((char, i) => (
                <span
                  key={`${textIdx}-${i}`}
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: `opacity 0.3s ease ${i * 0.07}s`,
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </Link>
  );
};

export default HeaderLogo;
