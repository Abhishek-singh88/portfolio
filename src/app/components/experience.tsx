"use client";

import Image from "next/image";
import { Briefcase } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeader } from "./section-divider";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="Experience"
        subtitle="My professional journey across backend engineering and blockchain development"
        count={experiences.length}
      />

      <div className="divide-y divide-[var(--edge)]">
        {experiences.map((exp) => (
          <div
            key={`${exp.company}-${exp.role}`}
            className="px-4 sm:px-6 py-4 hover:bg-[var(--surface)]/60 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[var(--edge)] bg-[var(--surface)]">
                  <Image
                    src={exp.logo}
                    alt={exp.company}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-medium text-[var(--fg)]">
                      {exp.company}
                    </h3>
                    {exp.type && (
                      <span className="rounded border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)]">
                    <Briefcase className="h-3 w-3 shrink-0 text-[var(--fg-subtle)]" />
                    <span>{exp.role}</span>
                  </div>
                </div>
              </div>

              <div className="font-mono text-xs text-[var(--fg-muted)] sm:text-right pl-[54px] sm:pl-0">
                {exp.duration}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
