"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  ChevronsUpDown,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeader } from "./section-divider";

export default function Projects() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  const toggleProject = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="projects" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="Featured Projects"
        subtitle="A showcase of my blockchain and full-stack development projects"
        count={projects.length}
      />

      <div className="divide-y divide-[var(--edge)]">
        {projects.map((project, idx) => {
          const isOpen = openIndices.includes(idx);

          return (
            <div key={project.title}>
              {/* Accordion Trigger Row */}
              <div
                onClick={() => toggleProject(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleProject(idx);
                  }
                }}
                aria-expanded={isOpen}
                className="flex cursor-pointer items-center justify-between gap-3 px-4 sm:px-6 py-3.5 hover:bg-[var(--surface)]/70 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)]">
                    <Box className="h-4 w-4" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm sm:text-base font-medium text-[var(--fg)]">
                      {project.title}
                    </h3>
                    <p className="truncate font-mono text-xs text-[var(--fg-muted)]">
                      {project.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} GitHub`}
                    title="View GitHub repository"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--fg-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} Live Site`}
                      title="Open live site"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--fg-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--fg-muted)]">
                    {isOpen ? (
                      <X className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronsUpDown className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </div>

              {/* Expanded Details */}
              {isOpen && (
                <div className="border-t border-[var(--edge)] bg-[var(--surface)]/40 px-4 sm:px-6 py-4 space-y-4">
                  <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--fg)] underline underline-offset-4 hover:opacity-80"
                      >
                        Live site
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] underline underline-offset-4 hover:text-[var(--fg)]"
                    >
                      Source code
                      <Github className="h-3 w-3" />
                    </a>
                  </div>

                  {project.image && (
                    <div className="relative aspect-video w-full max-w-xl overflow-hidden rounded-lg border border-[var(--edge)] bg-[var(--bg)]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  )}

                  {project.description && (
                    <p className="font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
                      {project.description}
                    </p>
                  )}

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--edge)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                      >
                        {tag}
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
