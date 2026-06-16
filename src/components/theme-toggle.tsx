"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("proveedia-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setIsDark(shouldUseDark);
  }, []);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("proveedia-theme", next ? "dark" : "light");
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



