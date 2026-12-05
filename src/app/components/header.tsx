"use client";

import { useEffect, useState } from "react";
import { Github, Moon, Sun } from "lucide-react";

const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header className="sticky top-0 z-40 h-14 bg-[var(--bg)]/85 backdrop-blur-md screen-line-after">
      <div className="flex h-full items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="font-mono text-lg font-bold tracking-tighter text-[var(--fg)] hover:opacity-80 transition-opacity"
          aria-label="Abhishek Singh Home"
        >
          AS
        </a>

        <nav className="hidden sm:flex items-center gap-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/abhishek-singh88"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--edge-strong)] transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--edge-strong)] transition-colors"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
