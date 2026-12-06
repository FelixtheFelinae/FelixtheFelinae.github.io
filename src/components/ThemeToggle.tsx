import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const storageKey = "site-theme";

export function ThemeToggle({ label }: { label: string }) {
  const [theme, setTheme] = useState<Theme>(
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    const appearance = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved === "dark" || saved === "light") return;
      } catch {
        // The system preference is still available if storage is disabled.
      }
      setTheme(appearance.matches ? "dark" : "light");
    };

    appearance.addEventListener("change", followSystem);
    return () => appearance.removeEventListener("change", followSystem);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // The choice can still be applied to this page.
    }
    setTheme(next);
  }

  return (
    <button className="theme-toggle" type="button" aria-label={label} aria-pressed={theme === "dark"} onClick={toggleTheme}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z" />
      </svg>
    </button>
  );
}
