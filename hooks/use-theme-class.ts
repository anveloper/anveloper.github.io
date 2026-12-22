"use client";

import { useSyncExternalStore } from "react";

/** tiles = 작업 타일 기본 스킨. 나머지 넷은 클래식 스킨의 테마 */
export type Theme = "tiles" | "light" | "dark" | "korean" | "terminal";

const VALID_THEMES: Theme[] = ["tiles", "light", "dark", "korean", "terminal"];
// 기본 스킨은 클래스가 없는 상태라 html 에서 지울 클래스만 둔다
const CLASSIC_CLASSES: Theme[] = ["light", "dark", "korean", "terminal"];

/**
 * 저장 키는 "skin". 예전 "theme" 키는 옛 코드가 방문만 해도 light/dark 를 자동 저장했기 때문에
 * 사용자가 고른 값인지 알 수 없다 — 그 값을 따르면 재방문자가 모두 클래식으로 보인다.
 */
export const SKIN_STORAGE_KEY = "skin";

const isValidTheme = (value: string | null): value is Theme => VALID_THEMES.includes(value as Theme);

// 헤더가 스킨마다 하나씩 있어 선택기도 둘이다 — 상태를 따로 두면 되돌리기가 먹지 않으므로 localStorage 하나를 함께 본다
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getTheme = (): Theme => {
  const saved = localStorage.getItem(SKIN_STORAGE_KEY);
  return isValidTheme(saved) ? saved : "tiles";
};

const setTheme = (next: Theme) => {
  // 테마 전환 순간에만 색상 transition을 활성화 (평소 hover 반응성·초기 로드 플래시 방지)
  const root = document.documentElement;
  root.classList.add("theme-transition");
  window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  root.classList.remove(...CLASSIC_CLASSES);
  if (next !== "tiles") root.classList.add(next);
  // 사용자가 직접 고를 때만 저장한다 — 기본값을 저장하면 나중에 기본 스킨을 바꿀 수 없다
  localStorage.setItem(SKIN_STORAGE_KEY, next);
  listeners.forEach((notify) => notify());
};

/** 첫 로드의 html 클래스는 app/layout.tsx 의 인라인 스크립트가 붙인다 */
export const useThemeClass = () => ({
  theme: useSyncExternalStore(subscribe, getTheme, (): Theme => "tiles"),
  setTheme,
});
