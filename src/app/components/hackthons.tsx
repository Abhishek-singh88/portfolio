"use client";

import { useState } from "react";
import { ChevronsUpDown, ExternalLink, Trophy, X } from "lucide-react";
import { hackathons } from "@/data/hackthons";
import { SectionHeader } from "./section-divider";

export default function HackathonSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="hackathons" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="Hackathons"
        subtitle="Rapid prototyping and shipped builds from competitive hackathons"
        count={hackathons.length}
      />

      <div className="divide-y divide-[var(--edge)]">
        {hackathons.map((hack, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div key={hack.name}>
              <div
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenIndex(isOpen ? null : idx);
                  }
                }}
                aria-expanded={isOpen}
                className="flex cursor-pointer items-center justify-between gap-3 px-4 sm:px-6 py-3.5 hover:bg-[var(--surface)]/70 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)]">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm sm:text-base font-medium text-[var(--fg)]">
                      {hack.name}
                    </h3>
                    <p className="truncate font-mono text-xs text-[var(--fg-muted)]">
                      {hack.title} · {hack.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={hack.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label="View hackathon project"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--fg-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--fg-muted)]">
                    {isOpen ? (
                      <X className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronsUpDown className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-[var(--edge)] bg-[var(--surface)]/40 px-4 sm:px-6 py-4 space-y-3">
                  <div className="flex flex-wrap gap-4 font-mono text-xs">
                    <a
                      href={hack.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg)] underline underline-offset-4 hover:opacity-80"
                    >
                      Live project
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={hack.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] underline underline-offset-4 hover:text-[var(--fg)]"
                    >
                      Hackathon page
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {hack.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[var(--edge)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
