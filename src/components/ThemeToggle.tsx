"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-amber-500/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 theme-light:border-slate-300 theme-light:bg-slate-100 theme-light:text-slate-700 theme-light:hover:border-amber-500/50 theme-light:hover:bg-slate-200 sm:px-4 sm:text-sm ${className}`}
      aria-label={isLight ? "Ver versión oscura" : "Ver versión clara"}
      title="Comparar diseño (temporal)"
    >
      {isLight ? (
        <>
          <Moon className="h-4 w-4 shrink-0" aria-hidden />
          <span className="hidden sm:inline">Versión oscura</span>
        </>
      ) : (
        <>
          <Sun className="h-4 w-4 shrink-0" aria-hidden />
          <span className="hidden sm:inline">Versión clara</span>
        </>
      )}
    </button>
  );
}
