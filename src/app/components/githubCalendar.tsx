"use client";

import { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "./section-divider";

export default function GitHubContribution() {
  const [scheme, setScheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () => {
      setScheme(
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="github" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="GitHub Activity"
        subtitle="Open-source contributions over the last year"
      />

      <div className="px-4 sm:px-6 py-5 space-y-4">
        <div className="overflow-x-auto rounded-lg border border-[var(--edge)] bg-[var(--surface)] p-4">
          <div className="min-w-[640px] flex justify-center">
            <GitHubCalendar
              username="abhishek-singh88"
              blockSize={11}
              blockMargin={4}
              fontSize={12}
              colorScheme={scheme}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <a
            href="https://github.com/abhishek-singh88"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] underline underline-offset-4 hover:text-[var(--fg)] transition-colors"
          >
            github.com/abhishek-singh88
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
