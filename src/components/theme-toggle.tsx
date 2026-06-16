"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const themeStorageKey = "proveedia-theme-v2";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(themeStorageKey);
    const shouldUseDark = stored === "dark";
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setIsDark(shouldUseDark);
  }, []);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(themeStorageKey, next ? "dark" : "light");
    setIsDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[var(--surface)] text-[var(--foreground)] shadow-sm ring-1 ring-[var(--line)] transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {isDark ? <Sun className="h-[22px] w-[22px] text-amber-400" /> : <Moon className="h-[22px] w-[22px] text-[var(--foreground)]" />}
    </button>
  );
}



