"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button type="button" onClick={toggleTheme} className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/10 text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>{theme === "dark" ? <Sun className="size-4"/> : <Moon className="size-4"/>}</button>;
}
