"use client";

import { useEffect, useState } from "react";

/** manuscript = 원고지 기본 스킨. 나머지 넷은 클래식 스킨의 테마 */
export type Theme = "manuscript" | "light" | "dark" | "korean" | "terminal";

const VALID_THEMES: Theme[] = ["manuscript", "light", "dark", "korean", "terminal"];
// 원고지는 클래스가 없는 상태라 html 에서 지울 클래스만 둔다
const CLASSIC_CLASSES: Theme[] = ["light", "dark", "korean", "terminal"];

/**
 * 저장 키는 "skin". 예전 "theme" 키는 옛 코드가 방문만 해도 light/dark 를 자동 저장했기 때문에
 * 사용자가 고른 값인지 알 수 없다 — 그 값을 따르면 재방문자가 모두 클래식으로 보인다.
 */
export const SKIN_STORAGE_KEY = "skin";

const isValidTheme = (value: string | null): value is Theme => VALID_THEMES.includes(value as Theme);

export const useThemeClass = () => {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(SKIN_STORAGE_KEY);
      if (isValidTheme(saved)) return saved;
    }
    return "manuscript";
  });

  useEffect(() => {
    const root = document.documentElement;
    CLASSIC_CLASSES.forEach((cls) => root.classList.remove(cls));
    if (theme !== "manuscript") root.classList.add(theme);
  }, [theme]);

  const setTheme = (next: Theme) => {
    // 테마 전환 순간에만 색상 transition을 활성화 (평소 hover 반응성·초기 로드 플래시 방지)
    const root = document.documentElement;
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 350);
    // 사용자가 직접 고를 때만 저장한다 — 기본값을 저장하면 나중에 기본 스킨을 바꿀 수 없다
    localStorage.setItem(SKIN_STORAGE_KEY, next);
    setThemeState(next);
  };

  return { theme, setTheme };
};
