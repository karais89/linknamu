"use client";

import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  // 서버 렌더링 결과와 불일치가 없도록, 마운트 전에는 아이콘을 그리지 않음.
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/50 text-lg shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-white/75 dark:border-white/10 dark:bg-white/[0.06] dark:hover:bg-white/[0.12]"
    >
      {isDark === null ? null : isDark ? "☀️" : "🌙"}
    </button>
  );
}
