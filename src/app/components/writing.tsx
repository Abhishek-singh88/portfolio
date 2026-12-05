import { ArrowUpRight, FileText } from "lucide-react";
import { articles } from "@/data/writing";
import { SectionHeader } from "./section-divider";

export default function Writing() {
  return (
    <section id="writing" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="Writing"
        subtitle="Notes, essays, and deep dives on engineering and beyond."
        count={articles.length}
      />

      <div className="divide-y divide-[var(--edge)]">
        {articles.map((article) => (
          <a
            key={article.url}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start sm:items-center justify-between gap-4 px-4 sm:px-6 py-4 hover:bg-[var(--surface)]/70 transition-colors"
          >
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors">
                <FileText className="h-4 w-4" />
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-sm sm:text-base font-medium text-[var(--fg)] leading-snug group-hover:underline underline-offset-4">
                  {article.title}
                </h3>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--fg-muted)]">
                  <span className="rounded border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--fg)]">
                    {article.platform}
                  </span>

                  {article.date && <span>{article.date}</span>}

                  {article.tags && article.tags.length > 0 && (
                    <span className="text-[var(--fg-subtle)]">
                      {article.tags.join(" · ")}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fg-muted)] group-hover:text-[var(--fg)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mt-1 sm:mt-0" />
          </a>
        ))}
      </div>
    </section>
  );
}
